import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Compass, Utensils, Droplets } from 'lucide-react';
import { useAura } from '../context/AuraContext';

type ActiveMenu = 'villas' | 'paquetes' | 'cuotas' | 'club' | 'b2b' | 'santuario' | null;

export const Navbar: React.FC = () => {
  const {
    lang,
    setLang,
    currency,
    setCurrency,
    setBookingOpen,
  } = useAura();

  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState<ActiveMenu>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setActiveMenu(null);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Close mega menu on click outside or escape key
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navItems = [
    { id: 'villas' as const, path: '/villas', es: 'Villas', en: 'Villas' },
    { id: 'paquetes' as const, path: '/paquetes', es: 'Paquetes', en: 'Packages' },
    { id: 'cuotas' as const, path: '/cuotas', es: 'Cuotas 0%', en: '0% Installments' },
    { id: 'club' as const, path: '/club', es: 'Club', en: 'Club' },
    { id: 'b2b' as const, path: '/b2b', es: 'Retiros B2B', en: 'B2B Retreats' },
    { id: 'santuario' as const, path: '/santuario', es: 'Santuario', en: 'Sanctuary' },
  ];

  return (
    <>
      {/* 
        APPLE-STYLE ULTRA-SLEEK TOP BAR 
        Height: exactly 44px (h-11) or 48px on sm (h-12).
        Glass effect, zero bulky borders, single-line text, no wrap.
      */}
      <header
        ref={navRef}
        onMouseLeave={() => setActiveMenu(null)}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || activeMenu !== null || mobileMenuOpen
            ? 'bg-[#121316]/92 backdrop-blur-xl border-b border-white/[0.08] shadow-lg'
            : 'bg-[#0A0B0D]/75 backdrop-blur-md border-b border-white/[0.05]'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-11 sm:h-12 flex items-center justify-between">
          {/* 1. BRAND MONOGRAM: Ultra-clean, no multi-line clutters */}
          <Link
            to="/"
            onClick={() => {
              setActiveMenu(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center gap-2 cursor-pointer focus:outline-none shrink-0"
            aria-label="AURA Santuario & Villas"
          >
            <span className="font-editorial text-lg sm:text-xl tracking-[0.25em] font-light text-[#F5F2EB] group-hover:text-white transition-colors uppercase">
              AURA
            </span>
          </Link>

          {/* 2. APPLE-STYLE NAV LINKS: Single words, small delicate font, horizontal no-wrap */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-[12px] font-normal tracking-wide">
            {navItems.map((item) => {
              const isActiveRoute = location.pathname === item.path;
              const isMenuOpen = activeMenu === item.id;
              return (
                <div key={item.id} className="relative">
                  <Link
                    to={item.path}
                    onMouseEnter={() => setActiveMenu(item.id)}
                    className={`inline-block py-2.5 transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                      isActiveRoute || isMenuOpen
                        ? 'text-white font-medium'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    <span>{lang === 'es' ? item.es : item.en}</span>
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* 3. RIGHT SIDE CONTROLS: Currency, Language & Compact Apple Button */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Currency */}
            <div className="hidden sm:flex items-center text-[10px] font-mono tracking-widest text-white/60">
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`cursor-pointer transition-colors ${
                  currency === 'USD' ? 'text-white font-bold' : 'hover:text-white'
                }`}
              >
                USD$
              </button>
              <span className="mx-1 text-white/20">/</span>
              <button
                type="button"
                onClick={() => setCurrency('PEN')}
                className={`cursor-pointer transition-colors ${
                  currency === 'PEN' ? 'text-white font-bold' : 'hover:text-white'
                }`}
              >
                PEN S/
              </button>
            </div>

            {/* Language */}
            <div className="hidden sm:flex items-center text-[10px] tracking-widest text-white/60 border-l border-white/10 pl-3">
              <button
                type="button"
                onClick={() => setLang('es')}
                className={`cursor-pointer transition-colors ${
                  lang === 'es' ? 'text-white font-bold' : 'hover:text-white'
                }`}
              >
                ES
              </button>
              <span className="mx-1 text-white/20">/</span>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`cursor-pointer transition-colors ${
                  lang === 'en' ? 'text-white font-bold' : 'hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            {/* Apple-style Compact Reservation Button */}
            <button
              type="button"
              onClick={() => {
                setActiveMenu(null);
                setBookingOpen(true);
              }}
              className="py-1 px-3.5 rounded-full bg-white text-[#121316] hover:bg-[#D8CFBC] text-[11px] font-medium tracking-wide transition-all duration-200 cursor-pointer shadow-sm active:scale-95 flex items-center gap-1"
            >
              <span>{lang === 'es' ? 'Reservar' : 'Book'}</span>
              <ArrowUpRight className="w-2.5 h-2.5 opacity-70" />
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 text-white/80 hover:text-white cursor-pointer"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* 
          4. APPLE-STYLE FULL-WIDTH DROPDOWN (MEGA-MENU)
          Subtle animation sliding from right underneath the 44px bar.
        */}
        <AnimatePresence>
          {activeMenu !== null && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="hidden md:block absolute top-11 sm:top-12 left-0 right-0 bg-[#121316]/98 backdrop-blur-3xl border-b border-white/[0.1] shadow-2xl overflow-hidden"
              onMouseEnter={() => setActiveMenu(activeMenu)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <div className="max-w-6xl mx-auto px-6 py-8">
                {/* VILLAS DROPDOWN */}
                {activeMenu === 'villas' && (
                  <div className="grid grid-cols-12 gap-8 text-left">
                    <div className="col-span-4 border-r border-white/10 pr-6 space-y-3">
                      <span className="text-[10px] uppercase tracking-widest text-[#D8CFBC] font-mono">
                        {lang === 'es' ? 'Colección Residencial' : 'Residential Collection'}
                      </span>
                      <h3 className="font-editorial text-2xl font-light text-white leading-tight">
                        {lang === 'es' ? 'Doce Santuarios Privados' : 'Twelve Standalone Sanctuaries'}
                      </h3>
                      <p className="text-xs text-white/60 font-light leading-relaxed">
                        {lang === 'es'
                          ? 'Arquitectura monolítica con piscinas temperadas y host residencial dedicado 24/7.'
                          : 'Monolithic architecture with private heated plunge pools and 24/7 resident host.'}
                      </p>
                      <Link
                        to="/villas"
                        onClick={() => setActiveMenu(null)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#D8CFBC] hover:text-white font-medium pt-2 group"
                      >
                        <span>{lang === 'es' ? 'Ver catálogo completo de villas' : 'Explore all villas'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>

                    <div className="col-span-5 space-y-3">
                      <span className="text-[10px] uppercase tracking-widest text-white/40 font-mono">
                        {lang === 'es' ? 'Categorías de Hospedaje' : 'Sanctuary Typologies'}
                      </span>
                      <ul className="space-y-2 text-xs">
                        <li>
                          <Link
                            to="/villas"
                            onClick={() => setActiveMenu(null)}
                            className="block p-2 rounded-lg hover:bg-white/5 transition-colors group"
                          >
                            <span className="font-medium text-white group-hover:text-[#D8CFBC] transition-colors block">
                              {lang === 'es' ? 'Villas Frente al Océano' : 'Oceanfront Villas'}
                            </span>
                            <span className="text-[11px] text-white/50 block">
                              {lang === 'es' ? 'Residencia Acantilado, Caleta Marina y Pabellón Pacífico' : 'Cliff Residence, Cove Sanctuary & Ocean Pavilion'}
                            </span>
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/villas"
                            onClick={() => setActiveMenu(null)}
                            className="block p-2 rounded-lg hover:bg-white/5 transition-colors group"
                          >
                            <span className="font-medium text-white group-hover:text-[#D8CFBC] transition-colors block">
                              {lang === 'es' ? 'Villas en Dunas & Desierto' : 'Desert & Dune Villas'}
                            </span>
                            <span className="text-[11px] text-white/50 block">
                              {lang === 'es' ? 'Piscina de piedra volcánica y fogata bajo las estrellas' : 'Volcanic plunge pool and stargazing sand firepits'}
                            </span>
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/villas"
                            onClick={() => setActiveMenu(null)}
                            className="block p-2 rounded-lg hover:bg-white/5 transition-colors group"
                          >
                            <span className="font-medium text-white group-hover:text-[#D8CFBC] transition-colors block">
                              {lang === 'es' ? 'Master Estates & Residencias Presidenciales' : 'Master Estates & Presidencial Compounds'}
                            </span>
                            <span className="text-[11px] text-white/50 block">
                              {lang === 'es' ? 'Hasta 8 huéspedes, helipuerto y mayordomo privado' : 'Up to 8 guests, private helipad and dedicated butler'}
                            </span>
                          </Link>
                        </li>
                      </ul>
                    </div>

                    <div className="col-span-3 bg-white/[0.02] border border-white/10 rounded-xl p-4 flex flex-col justify-between">
                      <div className="space-y-2">
                        <span className="text-[9px] uppercase tracking-widest text-[#25D366] font-mono font-bold">
                          {lang === 'es' ? 'Garantía Directa Web' : 'Direct Booking Guarantee'}
                        </span>
                        <h4 className="text-sm font-medium text-white">
                          {lang === 'es' ? '15% Off con Club AURA' : '15% Off with Club AURA'}
                        </h4>
                        <p className="text-[11px] text-white/60 leading-relaxed">
                          {lang === 'es'
                            ? 'Traslado de cortesía desde Pisco y botella de bienvenida.'
                            : 'Complimentary Pisco airport transfer and welcome reserve bottle.'}
                        </p>
                      </div>
                      <Link
                        to="/villas"
                        onClick={() => setActiveMenu(null)}
                        className="mt-4 text-center py-2 px-3 rounded-lg bg-white/10 hover:bg-white text-white hover:text-black text-[11px] font-medium transition-all"
                      >
                        {lang === 'es' ? 'Abrir Catálogo' : 'Open Catalog'}
                      </Link>
                    </div>
                  </div>
                )}

                {/* PAQUETES DROPDOWN */}
                {activeMenu === 'paquetes' && (
                  <div className="grid grid-cols-12 gap-8 text-left">
                    <div className="col-span-4 border-r border-white/10 pr-6 space-y-3">
                      <span className="text-[10px] uppercase tracking-widest text-[#D8CFBC] font-mono">
                        {lang === 'es' ? 'Estadías Completas' : 'Curated Journeys'}
                      </span>
                      <h3 className="font-editorial text-2xl font-light text-white leading-tight">
                        {lang === 'es' ? 'Paquetes de Autor con Beneficios' : 'Signature Author Packages'}
                      </h3>
                      <p className="text-xs text-white/60 font-light leading-relaxed">
                        {lang === 'es'
                          ? 'Estadías de 3 a 5 días con hasta 32% de ahorro, experiencias culinarias y bienestar termal.'
                          : 'Complete 3 to 5 day retreats with up to 32% savings, culinary pairings, and thermal spa.'}
                      </p>
                      <Link
                        to="/paquetes"
                        onClick={() => setActiveMenu(null)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#D8CFBC] hover:text-white font-medium pt-2 group"
                      >
                        <span>{lang === 'es' ? 'Ver todos los paquetes' : 'View all packages'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>

                    <div className="col-span-8 grid grid-cols-2 gap-4">
                      <Link
                        to="/paquetes"
                        onClick={() => setActiveMenu(null)}
                        className="p-3.5 rounded-xl border border-white/10 hover:border-white/30 bg-white/[0.02] hover:bg-white/[0.05] transition-all group"
                      >
                        <span className="text-[10px] font-mono uppercase tracking-widest text-[#D8CFBC] block mb-1">
                          3 Días / 2 Noches
                        </span>
                        <h4 className="text-sm font-medium text-white group-hover:text-[#D8CFBC] transition-colors">
                          {lang === 'es' ? 'Escape Íntimo Dunas & Mar' : 'Intimate Dunes & Ocean Escape'}
                        </h4>
                        <p className="text-[11px] text-white/50 mt-1 line-clamp-2">
                          {lang === 'es'
                            ? 'Villa con piscina temperada, cena a las brasas y cata en el desierto.'
                            : 'Plunge villa, wood-fired wine pairing dinner, and sunset dune tasting.'}
                        </p>
                      </Link>

                      <Link
                        to="/paquetes"
                        onClick={() => setActiveMenu(null)}
                        className="p-3.5 rounded-xl border border-white/10 hover:border-white/30 bg-white/[0.02] hover:bg-white/[0.05] transition-all group"
                      >
                        <span className="text-[10px] font-mono uppercase tracking-widest text-[#D8CFBC] block mb-1">
                          4 Días / 3 Noches
                        </span>
                        <h4 className="text-sm font-medium text-white group-hover:text-[#D8CFBC] transition-colors">
                          {lang === 'es' ? 'Retiro Bienestar & Sonido 432Hz' : 'Holistic Silence & 432Hz'}
                        </h4>
                        <p className="text-[11px] text-white/50 mt-1 line-clamp-2">
                          {lang === 'es'
                            ? 'Circuito hidrotermal, masajes con piedras calientes y baños de sonido.'
                            : 'Unlimited thermal circuit, hot stone rituals, and 432Hz sound immersion.'}
                        </p>
                      </Link>

                      <Link
                        to="/paquetes"
                        onClick={() => setActiveMenu(null)}
                        className="p-3.5 rounded-xl border border-white/10 hover:border-white/30 bg-white/[0.02] hover:bg-white/[0.05] transition-all group"
                      >
                        <span className="text-[10px] font-mono uppercase tracking-widest text-[#D8CFBC] block mb-1">
                          3 Días / 2 Noches
                        </span>
                        <h4 className="text-sm font-medium text-white group-hover:text-[#D8CFBC] transition-colors">
                          {lang === 'es' ? 'Aventura Marina & Yate Privado' : 'Marine Wildlife & Private Yacht'}
                        </h4>
                        <p className="text-[11px] text-white/50 mt-1 line-clamp-2">
                          {lang === 'es'
                            ? 'Yate privado a Islas Ballestas y travesía 4x4 en dunas vírgenes.'
                            : 'Private yacht charter to Ballestas and luxury 4x4 desert crossing.'}
                        </p>
                      </Link>

                      <Link
                        to="/paquetes"
                        onClick={() => setActiveMenu(null)}
                        className="p-3.5 rounded-xl border border-white/10 hover:border-white/30 bg-white/[0.02] hover:bg-white/[0.05] transition-all group"
                      >
                        <span className="text-[10px] font-mono uppercase tracking-widest text-[#D8CFBC] block mb-1">
                          3 Días / 2 Noches
                        </span>
                        <h4 className="text-sm font-medium text-white group-hover:text-[#D8CFBC] transition-colors">
                          {lang === 'es' ? 'Gourmet Fuego & Cava Privada' : 'Fuego Marino Gastronomy'}
                        </h4>
                        <p className="text-[11px] text-white/50 mt-1 line-clamp-2">
                          {lang === 'es'
                            ? 'Menú de autor con chef dedicado y maridaje de grandes cosechas.'
                            : 'Chef tasting menus, private sommelier flights, and artisan seafood.'}
                        </p>
                      </Link>
                    </div>
                  </div>
                )}

                {/* CUOTAS 0% DROPDOWN */}
                {activeMenu === 'cuotas' && (
                  <div className="grid grid-cols-12 gap-8 text-left">
                    <div className="col-span-4 border-r border-white/10 pr-6 space-y-3">
                      <span className="text-[10px] uppercase tracking-widest text-[#D8CFBC] font-mono">
                        {lang === 'es' ? 'Alianzas Financieras' : 'Official Banking Alliances'}
                      </span>
                      <h3 className="font-editorial text-2xl font-light text-white leading-tight">
                        {lang === 'es' ? 'Cuotas Sin Intereses' : '0% Interest Installments'}
                      </h3>
                      <p className="text-xs text-white/60 font-light leading-relaxed">
                        {lang === 'es'
                          ? 'Financia tu estadía en 3, 6, 9 o 12 cuotas fijas con TEA/TCEA 0.00% con los principales bancos del Perú.'
                          : 'Finance your sanctuary stay in 3, 6, 9 or 12 fixed installments with zero fees or interest.'}
                      </p>
                      <Link
                        to="/cuotas"
                        onClick={() => setActiveMenu(null)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#D8CFBC] hover:text-white font-medium pt-2 group"
                      >
                        <span>{lang === 'es' ? 'Abrir calculadora de cuotas' : 'Open installment calculator'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>

                    <div className="col-span-8 grid grid-cols-3 gap-4">
                      <div className="p-3 rounded-xl border border-white/10 bg-white/[0.02]">
                        <span className="text-xs font-semibold text-white block">BCP</span>
                        <span className="text-[10px] text-[#D8CFBC] block mt-0.5">Hasta 12 cuotas 0%</span>
                        <span className="text-[11px] text-white/50 block mt-2">Tarjetas Visa y Amex BCP + Millas LATAM Pass.</span>
                      </div>
                      <div className="p-3 rounded-xl border border-white/10 bg-white/[0.02]">
                        <span className="text-xs font-semibold text-white block">Interbank</span>
                        <span className="text-[10px] text-[#00843D] block mt-0.5">Hasta 12 cuotas 0%</span>
                        <span className="text-[11px] text-white/50 block mt-2">Tarjetas Visa y Mastercard + Millas Benefit.</span>
                      </div>
                      <div className="p-3 rounded-xl border border-white/10 bg-white/[0.02]">
                        <span className="text-xs font-semibold text-white block">BBVA</span>
                        <span className="text-[10px] text-[#004481] block mt-0.5">Hasta 12 pagos 0%</span>
                        <span className="text-[11px] text-white/50 block mt-2">Pagos Sin Intereses con Puntos BBVA.</span>
                      </div>
                      <div className="p-3 rounded-xl border border-white/10 bg-white/[0.02]">
                        <span className="text-xs font-semibold text-white block">Diners Club</span>
                        <span className="text-[10px] text-[#0079BE] block mt-0.5">Hasta 12 cuotas 0%</span>
                        <span className="text-[11px] text-white/50 block mt-2">Cuotas sin intereses en toda la colección AURA.</span>
                      </div>
                      <div className="p-3 rounded-xl border border-white/10 bg-white/[0.02]">
                        <span className="text-xs font-semibold text-white block">Scotiabank</span>
                        <span className="text-[10px] text-[#EC111A] block mt-0.5">Hasta 6 cuotas 0%</span>
                        <span className="text-[11px] text-white/50 block mt-2">Con tarjetas Scotia Visa y Mastercard.</span>
                      </div>
                      <div className="p-3 rounded-xl border border-white/10 bg-white/[0.04] flex flex-col justify-center items-center text-center">
                        <Link
                          to="/cuotas"
                          onClick={() => setActiveMenu(null)}
                          className="text-xs font-medium text-white hover:text-[#D8CFBC] transition-colors"
                        >
                          {lang === 'es' ? 'Simular mi cuota mensual →' : 'Simulate monthly payment →'}
                        </Link>
                      </div>
                    </div>
                  </div>
                )}

                {/* CLUB DROPDOWN */}
                {activeMenu === 'club' && (
                  <div className="grid grid-cols-12 gap-8 text-left">
                    <div className="col-span-5 border-r border-white/10 pr-6 space-y-3">
                      <span className="text-[10px] uppercase tracking-widest text-[#25D366] font-mono font-bold">
                        {lang === 'es' ? 'Membresía Gratuita' : 'Complimentary Membership'}
                      </span>
                      <h3 className="font-editorial text-2xl font-light text-white leading-tight">
                        {lang === 'es' ? 'AURA Privilege Club' : 'AURA Privilege Club'}
                      </h3>
                      <p className="text-xs text-white/60 font-light leading-relaxed">
                        {lang === 'es'
                          ? 'Únete al club y desbloquea inmediatamente un 15% de descuento en tus reservas directas con el código promocional AURA15.'
                          : 'Join the club to instantly unlock 15% off all direct bookings with promotional code AURA15.'}
                      </p>
                      <Link
                        to="/club"
                        onClick={() => setActiveMenu(null)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#D8CFBC] hover:text-white font-medium pt-2 group"
                      >
                        <span>{lang === 'es' ? 'Conocer todos los beneficios' : 'Explore all club perks'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>

                    <div className="col-span-7 grid grid-cols-2 gap-4">
                      <div className="p-3.5 rounded-xl border border-white/10 bg-white/[0.02]">
                        <span className="text-xs font-medium text-white block">15% Descuento Directo</span>
                        <span className="text-[11px] text-white/50 block mt-1">Aplica en todas las villas y fechas sin restricciones de temporada.</span>
                      </div>
                      <div className="p-3.5 rounded-xl border border-white/10 bg-white/[0.02]">
                        <span className="text-xs font-medium text-white block">Botella de Bienvenida</span>
                        <span className="text-[11px] text-white/50 block mt-1">Pisco Mosto Verde Gran Reserva de cortesía en tu villa.</span>
                      </div>
                      <div className="p-3.5 rounded-xl border border-white/10 bg-white/[0.02]">
                        <span className="text-xs font-medium text-white block">Early Check-in & Late Out</span>
                        <span className="text-[11px] text-white/50 block mt-1">Ingreso desde las 11:00 AM y salida extendida hasta las 4:00 PM.</span>
                      </div>
                      <div className="p-3.5 rounded-xl border border-white/10 bg-white/[0.02]">
                        <span className="text-xs font-medium text-white block">Traslado Aeropuerto Pisco</span>
                        <span className="text-[11px] text-white/50 block mt-1">Vehículo privado climatizado de cortesía ida y vuelta.</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* B2B RETREATS DROPDOWN */}
                {activeMenu === 'b2b' && (
                  <div className="grid grid-cols-12 gap-8 text-left">
                    <div className="col-span-5 border-r border-white/10 pr-6 space-y-3">
                      <span className="text-[10px] uppercase tracking-widest text-[#D8CFBC] font-mono">
                        {lang === 'es' ? 'Eventos & Directorios' : 'Corporate & Weddings'}
                      </span>
                      <h3 className="font-editorial text-2xl font-light text-white leading-tight">
                        {lang === 'es' ? 'Retiros de Negocios & Celebraciones' : 'Executive Summits & Weddings'}
                      </h3>
                      <p className="text-xs text-white/60 font-light leading-relaxed">
                        {lang === 'es'
                          ? 'Privatización de villas, salas con Starlink y gastronomía de autor para 10 a 60 invitados.'
                          : 'Sanctuary buyouts, boardroom technology, and custom catering for 10 to 60 guests.'}
                      </p>
                      <Link
                        to="/b2b"
                        onClick={() => setActiveMenu(null)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#D8CFBC] hover:text-white font-medium pt-2 group"
                      >
                        <span>{lang === 'es' ? 'Cotizador de eventos en línea' : 'Interactive event quotation'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>

                    <div className="col-span-7 grid grid-cols-2 gap-4">
                      <Link
                        to="/b2b"
                        onClick={() => setActiveMenu(null)}
                        className="p-3.5 rounded-xl border border-white/10 hover:border-white/30 bg-white/[0.02] transition-colors"
                      >
                        <span className="text-xs font-medium text-white block">Cumbres Ejecutivas & Directorios</span>
                        <span className="text-[11px] text-white/50 block mt-1">Tecnología Starlink, pantallas 4K y privacidad confidencial absoluta.</span>
                      </Link>
                      <Link
                        to="/b2b"
                        onClick={() => setActiveMenu(null)}
                        className="p-3.5 rounded-xl border border-white/10 hover:border-white/30 bg-white/[0.02] transition-colors"
                      >
                        <span className="text-xs font-medium text-white block">Bodas de Destino & Celebraciones</span>
                        <span className="text-[11px] text-white/50 block mt-1">Anfiteatro frente al Pacífico y banquetes marinos a las brasas.</span>
                      </Link>
                      <Link
                        to="/b2b"
                        onClick={() => setActiveMenu(null)}
                        className="p-3.5 rounded-xl border border-white/10 hover:border-white/30 bg-white/[0.02] transition-colors"
                      >
                        <span className="text-xs font-medium text-white block">Retiros de Bienestar Corporativo</span>
                        <span className="text-[11px] text-white/50 block mt-1">Yoga matutino, sound healing 432Hz y circuito hidrotermal.</span>
                      </Link>
                      <Link
                        to="/b2b"
                        onClick={() => setActiveMenu(null)}
                        className="p-3.5 rounded-xl border border-white/10 hover:border-white/30 bg-white/[0.02] transition-colors"
                      >
                        <span className="text-xs font-medium text-white block">Buyout Completo de Santuario</span>
                        <span className="text-[11px] text-white/50 block mt-1">Uso exclusivo de las 12 villas y todo el personal para su grupo.</span>
                      </Link>
                    </div>
                  </div>
                )}

                {/* SANTUARIO DROPDOWN */}
                {activeMenu === 'santuario' && (
                  <div className="grid grid-cols-12 gap-8 text-left">
                    <div className="col-span-4 border-r border-white/10 pr-6 space-y-3">
                      <span className="text-[10px] uppercase tracking-widest text-[#D8CFBC] font-mono">
                        {lang === 'es' ? 'La Experiencia AURA' : 'The AURA Experience'}
                      </span>
                      <h3 className="font-editorial text-2xl font-light text-white leading-tight">
                        {lang === 'es' ? 'Materia, Fuego & Bienestar' : 'Raw Matter, Fire & Stillness'}
                      </h3>
                      <p className="text-xs text-white/60 font-light leading-relaxed">
                        {lang === 'es'
                          ? 'Gastronomía marina de brasas, circuito termal a 38°C y frecuencias de sanación sonora.'
                          : 'Coastal fire gastronomy, 38°C thermal waters, and 432Hz acoustic sound healing.'}
                      </p>
                      <Link
                        to="/santuario"
                        onClick={() => setActiveMenu(null)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#D8CFBC] hover:text-white font-medium pt-2 group"
                      >
                        <span>{lang === 'es' ? 'Descubrir el santuario' : 'Discover the sanctuary'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>

                    <div className="col-span-8 grid grid-cols-3 gap-4">
                      <Link
                        to="/santuario"
                        onClick={() => setActiveMenu(null)}
                        className="p-3.5 rounded-xl border border-white/10 hover:border-white/30 bg-white/[0.02] transition-colors"
                      >
                        <Utensils className="w-4 h-4 text-[#D8CFBC] mb-2" />
                        <span className="text-xs font-medium text-white block">Fuego & Origen</span>
                        <span className="text-[11px] text-white/50 block mt-1">Gastronomía marina con pesca artesanal y horno de tierra.</span>
                      </Link>
                      <Link
                        to="/santuario"
                        onClick={() => setActiveMenu(null)}
                        className="p-3.5 rounded-xl border border-white/10 hover:border-white/30 bg-white/[0.02] transition-colors"
                      >
                        <Droplets className="w-4 h-4 text-[#D8CFBC] mb-2" />
                        <span className="text-xs font-medium text-white block">El Baño Termal</span>
                        <span className="text-[11px] text-white/50 block mt-1">Pozas termales a 38°C, sauna de cedro y baño de vapor.</span>
                      </Link>
                      <Link
                        to="/santuario"
                        onClick={() => setActiveMenu(null)}
                        className="p-3.5 rounded-xl border border-white/10 hover:border-white/30 bg-white/[0.02] transition-colors"
                      >
                        <Compass className="w-4 h-4 text-[#D8CFBC] mb-2" />
                        <span className="text-xs font-medium text-white block">Expediciones</span>
                        <span className="text-[11px] text-white/50 block mt-1">Yate privado a Ballestas, vuelo a Nazca y travesía en dunas.</span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 
          5. MOBILE FULL-SCREEN ACCORDION / DRAWER 
        */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden bg-[#0A0B0D]/98 backdrop-blur-2xl border-b border-white/10 px-6 py-6 space-y-4"
            >
              <nav className="flex flex-col space-y-3 text-sm">
                {navItems.map((item) => (
                  <Link
                    key={item.id}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 border-b border-white/5 flex items-center justify-between text-white/90 hover:text-white"
                  >
                    <span>{lang === 'es' ? item.es : item.en}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50" />
                  </Link>
                ))}
              </nav>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrency('USD')}
                    className={currency === 'USD' ? 'text-white font-bold' : 'text-white/40'}
                  >
                    USD$
                  </button>
                  <span>/</span>
                  <button
                    type="button"
                    onClick={() => setCurrency('PEN')}
                    className={currency === 'PEN' ? 'text-white font-bold' : 'text-white/40'}
                  >
                    PEN S/
                  </button>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setLang('es')}
                    className={lang === 'es' ? 'text-white font-bold' : 'text-white/40'}
                  >
                    ES
                  </button>
                  <span>/</span>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={lang === 'en' ? 'text-white font-bold' : 'text-white/40'}
                  >
                    EN
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
