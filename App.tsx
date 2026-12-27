
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import Services from './components/Services.tsx';
import WhyChooseUs from './components/WhyChooseUs.tsx';
import About from './components/About.tsx';
import Reviews from './components/Reviews.tsx';
import Contact from './components/Contact.tsx';
import Footer from './components/Footer.tsx';
import FloatingActions from './components/FloatingActions.tsx';
import QuickBookingModal from './components/QuickBookingModal.tsx';
import ServiceDetail from './components/ServiceDetail.tsx';
import PrivacyPolicy from './components/PrivacyPolicy.tsx';
import Terms from './components/Terms.tsx';
import { COMPANY_NAME, LOCATION, WORKING_HOURS } from './constants.tsx';
import { usePageMeta } from './seo.ts';

// Simple context-like state management for the modal
export const useBookingModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [service, setService] = useState('AC Repair & Service');

  const openModal = (s?: string) => {
    if (s) setService(s);
    setIsOpen(true);
  };

  const closeModal = () => setIsOpen(false);

  return { isOpen, service, openModal, closeModal };
};

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

const Home: React.FC<{ openModal: (s?: string) => void }> = ({ openModal }) => {
  usePageMeta({
    title: `${COMPANY_NAME} | Independent AC & Appliance Repair in ${LOCATION}`,
    description: `${COMPANY_NAME} is an independent appliance repair service provider in ${LOCATION} offering AC repair, washing machine repair, and fridge repair. Open ${WORKING_HOURS}.`,
    path: '/',
  });

  return (
    <>
      <Hero onOpenBooking={() => openModal()} />
      <Services onOpenBooking={(s) => openModal(s)} />
      <WhyChooseUs />
      <About />
      <Reviews />
      <Contact />
    </>
  );
};

const NotFound: React.FC = () => {
  usePageMeta({
    title: `Page Not Found | ${COMPANY_NAME}`,
    description: `The requested page could not be found on ${COMPANY_NAME}.`,
    path: '/404',
    robots: 'noindex, follow',
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      <div className="flex-1 flex flex-col items-center justify-center text-slate-900 p-6 text-center">
        <h1 className="text-4xl font-black mb-4">Page Not Found</h1>
        <p className="text-lg text-slate-600 mb-8">The page you are looking for does not exist.</p>
        <Link to="/" className="bg-blue-600 text-white px-8 py-3 rounded-full font-black uppercase tracking-widest hover:bg-blue-700 transition-all">
          Back to Home
        </Link>
      </div>
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  const { isOpen, service, openModal, closeModal } = useBookingModal();

  return (
    <Router>
      <ScrollManager />
      <div className="min-h-screen bg-white">
        <main className="pb-24 md:pb-0">
          <Routes>
            <Route path="/" element={
              <>
                <Header />
                <Home openModal={openModal} />
                <Footer />
              </>
            } />
            <Route path="/services/:slug" element={
              <ServiceDetail onOpenBooking={(s) => openModal(s)} />
            } />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <FloatingActions onOpenBooking={() => openModal()} />
        <QuickBookingModal 
          isOpen={isOpen} 
          onClose={closeModal} 
          initialService={service} 
        />
      </div>
    </Router>
  );
};

export default App;
