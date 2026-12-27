require('dotenv').config();
const crypto = require('crypto');
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const PORT = Number(process.env.PORT) || 3003;

// --- Security & CORS configuration ---
const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173,http://localhost:4173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// --- In-memory rate limiter (replace with Redis/edge store in multi-instance prod) ---
const rateBuckets = new Map();
const createRateLimiter = ({ windowMs, max }) => (req, res, next) => {
  const key = req.ip || 'unknown';
  const now = Date.now();
  const bucket = rateBuckets.get(key) || { count: 0, resetAt: now + windowMs };
  if (now > bucket.resetAt) {
    bucket.count = 0;
    bucket.resetAt = now + windowMs;
  }
  bucket.count += 1;
  rateBuckets.set(key, bucket);
  if (bucket.count > max) {
    return res.status(429).json({ error: 'Too many requests. Please try again later.' });
  }
  return next();
};

const leadLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 10 });
const askLimiter = createRateLimiter({ windowMs: 5 * 60 * 1000, max: 20 });

// --- Duplicate submission guard (10-minute window) ---
const recentSubmissions = new Map();
const isDuplicate = (fingerprint) => {
  const now = Date.now();
  for (const [key, expiresAt] of recentSubmissions.entries()) {
    if (now > expiresAt) recentSubmissions.delete(key);
  }
  if (recentSubmissions.has(fingerprint)) return true;
  recentSubmissions.set(fingerprint, now + 10 * 60 * 1000);
  return false;
};

// --- Owner authentication for admin routes (server-side only) ---
const requireOwnerAuth = (req, res, next) => {
  const configuredToken = process.env.ADMIN_API_TOKEN;
  if (!configuredToken || configuredToken.length < 24) {
    return res.status(503).json({
      error: 'Admin access is not configured on this server.',
    });
  }
  const authHeader = req.headers.authorization || '';
  const supplied = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const a = Buffer.from(supplied);
  const b = Buffer.from(configuredToken);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  return next();
};

// --- Input sanitization & validation ---
const cleanString = (value, maxLength = 500) => {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLength);
};

const ALLOWED_PATHS = new Set(['general', 'partnership', 'consultation', 'demo']);
const ALLOWED_STATUSES = new Set(['new', 'reviewing', 'replied', 'closed']);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateLeadPayload = (body) => {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid request payload.' };
  }
  // Honeypot trap
  if (cleanString(body.website, 100)) {
    return { isBot: true };
  }

  const inquiryPath = ALLOWED_PATHS.has(body.inquiryPath) ? body.inquiryPath : 'general';
  const name = cleanString(body.name, 120);
  const email = cleanString(body.email, 200).toLowerCase();
  const projectType = cleanString(body.projectType, 120);
  const description = cleanString(body.description, 3000);
  const company = cleanString(body.company, 160);
  const phone = cleanString(body.phone, 40);
  const budget = cleanString(body.budget, 60) || 'Not sure yet';
  const timeline = cleanString(body.timeline, 60) || 'Not sure yet';
  const preferredTime = cleanString(body.preferredTime, 120);
  const ndaRequested = Boolean(body.ndaRequested);
  const consent = Boolean(body.consent);

  if (!name || !email || !projectType || !description) {
    return { error: 'Name, email, project type, and description are required.' };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { error: 'Please provide a valid email address.' };
  }
  if (!consent) {
    return { error: 'Consent is required before submitting an inquiry.' };
  }

  return {
    lead: {
      id: `lead_${crypto.randomBytes(8).toString('hex')}`,
      status: 'new',
      inquiryPath,
      name,
      email,
      projectType,
      description,
      company,
      phone,
      budget,
      timeline,
      preferredTime,
      ndaRequested,
      createdAt: new Date().toISOString(),
    },
  };
};

// In-memory store fallback (replace with durable database such as Postgres/Firestore in production)
const leadsStore = [];

// --- Retry helper for outbound forwarding ---
const postWithRetry = async (url, payload, maxAttempts = 3) => {
  let lastError;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await axios({
        method: 'post',
        url,
        data: new URLSearchParams(payload).toString(),
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        timeout: 8000,
      });
    } catch (err) {
      lastError = err;
      if (attempt < maxAttempts) {
        await new Promise((resolve) => setTimeout(resolve, 400 * attempt));
      }
    }
  }
  throw lastError;
};

// --- Redacted safe logging ---
const logInfo = (event, meta = {}) => {
  console.log(JSON.stringify({ level: 'info', event, time: new Date().toISOString(), ...meta }));
};

const logError = (event, meta = {}) => {
  console.error(JSON.stringify({ level: 'error', event, time: new Date().toISOString(), ...meta }));
};

// --- Health check ---
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'vbuild-api',
    durableStorageConfigured: Boolean(process.env.GOOGLE_APPS_SCRIPT_URL),
    adminAuthConfigured: Boolean(process.env.ADMIN_API_TOKEN && process.env.ADMIN_API_TOKEN.length >= 24),
  });
});

// --- Public lead submission endpoint ---
app.post('/api/leads', leadLimiter, async (req, res) => {
  const result = validateLeadPayload(req.body);
  if (result.isBot) {
    return res.status(200).json({ received: true });
  }
  if (result.error) {
    return res.status(400).json({ error: result.error });
  }

  const { lead } = result;
  const fingerprint = crypto
    .createHash('sha256')
    .update(`${lead.inquiryPath}|${lead.email}|${lead.projectType}|${lead.description.slice(0, 100)}`)
    .digest('hex');

  if (isDuplicate(fingerprint)) {
    return res.status(409).json({
      error: 'A similar inquiry was recently received. We will review it and follow up.',
    });
  }

  leadsStore.unshift(lead);
  logInfo('lead_received', { leadId: lead.id, inquiryPath: lead.inquiryPath });

  const sheetUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
  if (sheetUrl) {
    try {
      await postWithRetry(sheetUrl, {
        id: lead.id,
        status: lead.status,
        inquiryPath: lead.inquiryPath,
        name: lead.name,
        email: lead.email,
        projectType: lead.projectType,
        description: lead.description,
        company: lead.company,
        phone: lead.phone,
        budget: lead.budget,
        timeline: lead.timeline,
        preferredTime: lead.preferredTime,
        ndaRequested: String(lead.ndaRequested),
        createdAt: lead.createdAt,
      });
      logInfo('lead_forwarded', { leadId: lead.id });
    } catch (err) {
      logError('lead_forward_failed', { leadId: lead.id, reason: err.message });
    }
  }

  return res.status(201).json({
    received: true,
    leadId: lead.id,
    message: "Your request has been received. We'll review your requirements and confirm the next steps.",
  });
});

// --- Owner-only admin endpoints ---
app.get('/api/admin/leads', requireOwnerAuth, (_req, res) => {
  res.json({ count: leadsStore.length, leads: leadsStore });
});

app.patch('/api/admin/leads/:id', requireOwnerAuth, (req, res) => {
  const lead = leadsStore.find((item) => item.id === req.params.id);
  if (!lead) {
    return res.status(404).json({ error: 'Lead not found' });
  }
  const nextStatus = cleanString(req.body?.status, 32);
  if (!ALLOWED_STATUSES.has(nextStatus)) {
    return res.status(400).json({ error: 'Invalid lead status' });
  }
  lead.status = nextStatus;
  logInfo('lead_status_updated', { leadId: lead.id, status: nextStatus });
  return res.json({ lead });
});

// --- Optional AI assistant endpoint (factual VBUILD context only) ---
const genAI = process.env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  : null;

const vbuildContact = {
  email: process.env.CONTACT_EMAIL || 'mayurchouhan8055@gmail.com',
  whatsapp: '+91 62638 50508',
};

const getFallbackAnswer = (question) => {
  const q = question.toLowerCase();
  if (q.includes('service')) {
    return 'VBUILD offers Flutter Mobile Development, Web Applications & SaaS, Business Software & Automation, AI Integrations, UI/UX & Animation, and White-Label Development Partnerships.';
  }
  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('whatsapp')) {
    return `You can contact VBUILD at ${vbuildContact.email} or via WhatsApp at ${vbuildContact.whatsapp}, or submit the inquiry form on the website.`;
  }
  return 'Please share your question using our contact form and we will follow up directly.';
};

app.post('/api/ask', askLimiter, async (req, res) => {
  const question = cleanString(req.body?.question, 500);
  if (!question) {
    return res.status(400).json({ error: 'No question provided.' });
  }
  if (!genAI) {
    return res.json({ answer: getFallbackAnswer(question) });
  }
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const prompt = `You are a concise, truthful assistant for VBUILD (an independent software development studio led by Mayur Chouhan, not an incorporated legal entity). Do not invent metrics, team sizes, pricing guarantees, or testimonials. Contact: ${vbuildContact.email}, WhatsApp: ${vbuildContact.whatsapp}. User question: ${question}`;
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return res.json({ answer: response.text() });
  } catch (err) {
    logError('ai_ask_failed', { reason: err.message });
    return res.json({ answer: getFallbackAnswer(question) });
  }
});

// --- Global error handler (no stack traces leaked) ---
app.use((err, _req, res, _next) => {
  if (err && err.message === 'Origin not allowed by CORS') {
    return res.status(403).json({ error: 'Origin not allowed.' });
  }
  logError('unhandled_error', { reason: err?.message || 'unknown' });
  return res.status(500).json({ error: 'Internal server error.' });
});

app.listen(PORT, () => {
  logInfo('server_started', { port: PORT });
});
