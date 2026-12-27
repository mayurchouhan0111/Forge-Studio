import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import HomePage from './pages/HomePage';
import WorkPage from './pages/WorkPage';
import CaseStudyPage from './pages/CaseStudyPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import WhiteLabelPage from './pages/WhiteLabelPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { PrivacyPage, TermsPage } from './pages/LegalPages';
import NotFoundPage from './pages/NotFoundPage';
import { ROUTES } from './config/site';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingInitialType, setBookingInitialType] = useState('general');

  const handleOpenBooking = (type = 'general') => {
    setBookingInitialType(type);
    setIsBookingOpen(true);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#080808] text-[#F5F2E8]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ScrollManager />
        <Header onOpenBooking={handleOpenBooking} />
        <main id="main-content" className="flex-1">
          <Routes>
            <Route path={ROUTES.home} element={<HomePage onOpenBooking={handleOpenBooking} />} />
            <Route path={ROUTES.work} element={<WorkPage />} />
            <Route path="/work/:slug" element={<CaseStudyPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path={ROUTES.whiteLabel} element={<WhiteLabelPage />} />
            <Route path={ROUTES.about} element={<AboutPage />} />
            <Route path={ROUTES.contact} element={<ContactPage />} />
            <Route path={ROUTES.privacy} element={<PrivacyPage />} />
            <Route path={ROUTES.terms} element={<TermsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <BookingModal
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
          initialType={bookingInitialType}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
