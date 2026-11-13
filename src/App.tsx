import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuraProvider, useAura } from './context/AuraContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { VillaDetailModal } from './components/VillaDetailModal';
import { BookingDrawer } from './components/BookingDrawer';
import { WhatsAppLogo } from './components/SocialIcons';

// Dedicated Pages
import { HomePage } from './pages/HomePage';
import { VillasCatalogPage } from './pages/VillasCatalogPage';
import { PaquetesPage } from './pages/PaquetesPage';
import { BankAlliancesPage } from './pages/BankAlliancesPage';
import { ClubPage } from './pages/ClubPage';
import { B2BRetreatsPage } from './pages/B2BRetreatsPage';
import { SantuarioPage } from './pages/SantuarioPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
};

// Official Circular WhatsApp Concierge Floating Action Button (No pill container, no blinking dot)
const FloatingWhatsAppHost: React.FC = () => {
  const { lang, buildWhatsAppUrl } = useAura();

  const handleClick = () => {
    const text =
      lang === 'es'
        ? 'Hola AURA Sanctuary Concierge, deseo consultar disponibilidad y tarifas privadas.'
        : 'Hello AURA Sanctuary Concierge, looking for private villa rates and availability.';
    window.open(buildWhatsAppUrl(text), '_blank');
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="WhatsApp Concierge Oficial 24/7"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-2xl flex items-center justify-center transition-transform duration-300 hover:scale-110 active:scale-95 cursor-pointer"
    >
      <WhatsAppLogo className="w-8 h-8" variant="badge" />
    </button>
  );
};

const MainContent: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="min-h-screen w-full bg-[#0A0B0D] text-[#F5F2EB] overflow-x-hidden selection:bg-white selection:text-[#121316] flex flex-col justify-between">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/villas" element={<VillasCatalogPage />} />
            <Route path="/paquetes" element={<PaquetesPage />} />
            <Route path="/cuotas" element={<BankAlliancesPage />} />
            <Route path="/club" element={<ClubPage />} />
            <Route path="/b2b" element={<B2BRetreatsPage />} />
            <Route path="/santuario" element={<SantuarioPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <VillaDetailModal />
        <BookingDrawer />
        <FloatingWhatsAppHost />
      </div>
    </HashRouter>
  );
};

export function App() {
  return (
    <AuraProvider>
      <MainContent />
    </AuraProvider>
  );
}

export default App;
