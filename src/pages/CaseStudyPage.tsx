import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SeoMeta from '../components/SeoMeta';
import { PROJECTS } from '../data/projects';
import { ROUTES } from '../config/site';
import NotFoundPage from './NotFoundPage';

const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) return <NotFoundPage />;

  return (
    <article className="bg-[#080808] py-14 sm:py-20 px-4 sm:px-8 border-b border-[#F5F2E8]/10">
      <SeoMeta
        title={`${project.title} — Case Study`}
        description={project.summary}
        path={`/work/${project.slug}`}
      />

      <div className="max-w-5xl mx-auto space-y-12">
        <Link to={ROUTES.work} className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#A8A298] hover:text-[#FF4D19] transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Selected Work</span>
        </Link>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="section-eyebrow">{project.status}</span>
            <span className="text-[11px] uppercase tracking-[0.12em] text-[#A8A298]">· {project.category}</span>
          </div>
          <h1 className="font-display font-medium uppercase leading-[0.9] headline-gold-gradient text-[clamp(3rem,8vw,5.6rem)]">
            {project.title}
          </h1>
          <p className="text-base text-[#C5BFB4] max-w-2xl leading-relaxed">
            {project.summary}
          </p>
        </header>

        {project.gallery && project.gallery.length > 0 ? (
          <section aria-label="Product screenshots" className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {project.gallery.map((img) => (
                <figure key={img.src} className="overflow-hidden rounded-xl border border-[#F5F2E8]/12 bg-[#151515]">
                  <div className="aspect-[16/10] overflow-hidden bg-[#0E0E0E]">
                    <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  <figcaption className="px-4 py-3 text-xs text-[#A8A298]">{img.caption}</figcaption>
                </figure>
              ))}
            </div>
            <p className="text-xs text-[#7D7870]">{project.assetNotice}</p>
          </section>
        ) : (
          <div className="p-8 rounded-xl border border-dashed border-[#F5F2E8]/20 bg-[#151515] text-center space-y-2">
            <p className="font-display uppercase text-xl text-[#F5F2E8]">Verified Screenshots Pending</p>
            <p className="text-xs text-[#A8A298] max-w-lg mx-auto">{project.assetNotice}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-[#F5F2E8]/12 pt-10">
          <section className="space-y-2">
            <h2 className="section-eyebrow">The Problem</h2>
            <p className="text-sm text-[#C5BFB4] leading-relaxed">{project.problem}</p>
          </section>
          <section className="space-y-2">
            <h2 className="section-eyebrow">The Solution</h2>
            <p className="text-sm text-[#C5BFB4] leading-relaxed">{project.solution}</p>
          </section>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#F5F2E8]/12 pt-10 text-sm">
          <div>
            <h2 className="text-[11px] uppercase tracking-[0.14em] text-[#7D7870] mb-2">Contribution</h2>
            <p className="text-[#F5F2E8] leading-relaxed">{project.contribution}</p>
          </div>
          <div>
            <h2 className="text-[11px] uppercase tracking-[0.14em] text-[#7D7870] mb-2">Collaboration</h2>
            <p className="text-[#F5F2E8] leading-relaxed">{project.collaborators}</p>
          </div>
          <div>
            <h2 className="text-[11px] uppercase tracking-[0.14em] text-[#7D7870] mb-2">Technology</h2>
            <p className="text-[#F5F2E8]">{project.technologies.join(' · ')}</p>
          </div>
        </section>

        <section className="border-t border-[#F5F2E8]/12 pt-10 space-y-3">
          <h2 className="font-display uppercase text-2xl text-[#F5F2E8]">Implementation Notes</h2>
          <ul className="space-y-2 text-sm text-[#C5BFB4]">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D19] mt-2 flex-shrink-0" aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="pt-4 flex flex-wrap items-center gap-6">
          {project.links.map((l) => (
            <Link key={l.label} to={l.url} className="pill-cta pill-cta-primary">
              <span>{l.label}</span>
              <span className="pill-arrow">
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
};

export default CaseStudyPage;
