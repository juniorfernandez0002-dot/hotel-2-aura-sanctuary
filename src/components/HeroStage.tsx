import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, ArrowRight, Tag, Sun } from 'lucide-react';
import { useAura } from '../context/AuraContext';

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=2400&q=90',
    titleEs: 'La Arquitectura del Silencio',
    titleEn: 'The Architecture of Silence',
    subEs: 'Oasis monolítico entre dunas doradas y las mareas vírgenes del Pacífico.',
    subEn: 'Monolithic sanctuary sculpted between untamed dunes and Pacific tides.',
    location: '13°50\'S 76°15\'W · BAHÍA DE PARACAS, PERÚ',
  },
  {
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2400&q=90',
    titleEs: 'Materia Pura & Infinitud',
    titleEn: 'Raw Matter & Infinite Horizons',
    subEs: 'Piedra de travertino, hormigón y piscinas privadas voladas sobre el mar.',
    subEn: 'Honed travertine, architectural concrete, and suspended sea-pools.',
    location: 'PENÍNSULA DE PARACAS · RESERVA MARINA PROTEGIDA',
  },
  {
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=2400&q=90',
    titleEs: 'Doce Santuarios Únicos',
    titleEn: 'Twelve Standalone Sanctuaries',
    subEs: 'Privacidad absoluta con piscina temperada y host residencial dedicado 24/7.',
    subEn: 'Absolute seclusion with private heated plunge and resident butler.',
    location: 'DUNAS DE ICA · DESIERTO COSTERO DEL PERÚ',
  },
];

export const HeroStage: React.FC = () => {
  const { lang, setBookingOpen, setAppliedPromoCode } = useAura();
  const [currentSlide, setCurrentSlide] = useState(0);

  const [checkIn, setCheckIn] = useState('2026-11-20');
  const [checkOut, setCheckOut] = useState('2026-11-23');
  const [guests, setGuests] = useState('2');
  const [promoCode, setPromoCode] = useState('AURA15');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  const handleSearch = () => {
    setAppliedPromoCode(promoCode.trim().toUpperCase());
    setBookingOpen(true);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#0A0B0D] text-[#F5F2EB]"
    >
      {/* 1. CINEMATIC BACKGROUND SLIDER */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <img
              src={slide.image}
              alt="AURA Sanctuary Panorama"
              className="w-full h-full object-cover object-center brightness-[0.72] contrast-[1.08]"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-black/30 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 pointer-events-none" />
      </div>

      {/* TOP GAP FOR FLOATING NAVBAR */}
      <div className="h-24 sm:h-28" />

      {/* 2. HERO CONTENT - BALANCED EDITORIAL SCALE */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full my-auto text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#D8CFBC] font-mono mb-4"
        >
          <Sun className="w-3 h-3 text-[#B87333]" />
          <span>{slide.location}</span>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3 max-w-4xl"
          >
            <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[0.95] text-[#F5F2EB] drop-shadow-xl">
              {lang === 'es' ? slide.titleEs : slide.titleEn}
            </h1>
            <p className="max-w-xl mx-auto text-xs sm:text-sm font-light text-[#EAE5D9]/85 leading-relaxed tracking-wide pt-1">
              {lang === 'es' ? slide.subEs : slide.subEn}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* SLIDE INDICATORS */}
        <div className="flex items-center gap-3 mt-6">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              className="group flex items-center gap-1.5 cursor-pointer p-1"
              aria-label={`Slide 0${idx + 1}`}
            >
              <span
                className={`font-mono text-[9px] tracking-widest transition-colors ${
                  currentSlide === idx ? 'text-[#F5F2EB] font-bold' : 'text-white/40 group-hover:text-white/70'
                }`}
              >
                0{idx + 1}
              </span>
              <span
                className={`h-0.5 transition-all duration-500 rounded-full ${
                  currentSlide === idx ? 'w-6 bg-[#D8CFBC]' : 'w-2 bg-white/20 group-hover:w-4'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* 3. REFINED SLEEK RESERVATION DOCK (Sleek, Compact, Clean) */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 max-w-4xl mx-auto w-full px-4 mb-6 sm:mb-10"
      >
        <div className="bg-[#121316]/95 backdrop-blur-2xl border border-white/20 rounded-xl p-2 sm:p-2.5 shadow-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 items-center text-xs">
          {/* Check-In */}
          <div
            onClick={() => {
              const el = document.getElementById('hero-in') as HTMLInputElement;
              try { el?.showPicker(); } catch { el?.focus(); }
            }}
            className="flex items-center gap-2.5 px-3 py-1.5 border-b sm:border-b-0 sm:border-r border-white/10 cursor-pointer group"
          >
            <Calendar className="w-3.5 h-3.5 text-[#D8CFBC] group-hover:text-white transition-colors shrink-0" />
            <div className="text-left w-full">
              <label htmlFor="hero-in" className="block text-[8px] uppercase tracking-widest text-[#D8CFBC] font-bold cursor-pointer">
                {lang === 'es' ? 'Llegada' : 'Check-in'}
              </label>
              <input
                id="hero-in"
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                onClick={(e) => {
                  e.stopPropagation();
                  try { e.currentTarget.showPicker(); } catch {}
                }}
                className="w-full bg-transparent text-[#F5F2EB] font-medium text-xs focus:outline-none cursor-pointer [color-scheme:dark] [&::-webkit-calendar-picker-indicator]:hidden"
              />
            </div>
          </div>

          {/* Check-Out */}
          <div
            onClick={() => {
              const el = document.getElementById('hero-out') as HTMLInputElement;
              try { el?.showPicker(); } catch { el?.focus(); }
            }}
            className="flex items-center gap-2.5 px-3 py-1.5 border-b sm:border-b-0 sm:border-r border-white/10 cursor-pointer group"
          >
            <Calendar className="w-3.5 h-3.5 text-[#D8CFBC] group-hover:text-white transition-colors shrink-0" />
            <div className="text-left w-full">
              <label htmlFor="hero-out" className="block text-[8px] uppercase tracking-widest text-[#D8CFBC] font-bold cursor-pointer">
                {lang === 'es' ? 'Salida' : 'Check-out'}
              </label>
              <input
                id="hero-out"
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                onClick={(e) => {
                  e.stopPropagation();
                  try { e.currentTarget.showPicker(); } catch {}
                }}
                className="w-full bg-transparent text-[#F5F2EB] font-medium text-xs focus:outline-none cursor-pointer [color-scheme:dark] [&::-webkit-calendar-picker-indicator]:hidden"
              />
            </div>
          </div>

          {/* Guests */}
          <div className="flex items-center gap-2.5 px-3 py-1.5 border-b sm:border-b-0 sm:border-r border-white/10">
            <Users className="w-3.5 h-3.5 text-[#D8CFBC] shrink-0" />
            <div className="text-left w-full">
              <label htmlFor="hero-guests" className="block text-[8px] uppercase tracking-widest text-[#D8CFBC] font-bold">
                {lang === 'es' ? 'Huéspedes' : 'Guests'}
              </label>
              <select
                id="hero-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full bg-transparent text-[#F5F2EB] font-medium text-xs focus:outline-none cursor-pointer"
              >
                <option value="1" className="bg-[#121316]">1 {lang === 'es' ? 'Huésped' : 'Guest'}</option>
                <option value="2" className="bg-[#121316]">2 {lang === 'es' ? 'Huéspedes' : 'Guests'}</option>
                <option value="4" className="bg-[#121316]">4 {lang === 'es' ? 'Huéspedes' : '4 Guests'}</option>
                <option value="6" className="bg-[#121316]">6 {lang === 'es' ? 'Huéspedes' : '6 Guests'}</option>
              </select>
            </div>
          </div>

          {/* Promo Code */}
          <div className="flex items-center gap-2.5 px-3 py-1.5 border-b sm:border-b-0 lg:border-r border-white/10">
            <Tag className="w-3.5 h-3.5 text-[#D8CFBC] shrink-0" />
            <div className="text-left w-full">
              <label htmlFor="hero-promo" className="block text-[8px] uppercase tracking-widest text-[#D8CFBC] font-bold">
                {lang === 'es' ? 'Cupón Club' : 'Club Code'}
              </label>
              <input
                id="hero-promo"
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                placeholder="AURA15"
                className="w-full bg-transparent text-[#25D366] font-mono font-bold text-xs uppercase focus:outline-none"
              />
            </div>
          </div>

          {/* Search CTA */}
          <button
            type="button"
            onClick={handleSearch}
            className="w-full py-2.5 px-4 rounded-lg bg-white hover:bg-[#D8CFBC] text-[#121316] text-[10px] uppercase tracking-[0.2em] font-black transition-all transform hover:scale-[1.02] cursor-pointer shadow-md flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <span>{lang === 'es' ? 'Tarifas' : 'Check Rates'}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </motion.div>
    </section>
  );
};
