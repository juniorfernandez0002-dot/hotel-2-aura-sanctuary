import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Users, Bed, Check, ArrowUpRight } from 'lucide-react';
import { useAura } from '../context/AuraContext';
import { VILLAS, Villa } from '../data/villasData';
import { BankBadgesRow } from '../components/OfficialBankBadges';

export const VillasCatalogPage: React.FC = () => {
  const {
    lang,
    currency,
    exchangeRate,
    setSelectedVilla,
    setBookingOpen,
    setTargetVillaId,
  } = useAura();

  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', es: 'Todas las Villas (8)', en: 'All Villas (8)' },
    { id: 'ocean', es: 'Frente al Océano', en: 'Oceanfront' },
    { id: 'dunes', es: 'Dunas & Silencio', en: 'Dunes & Silence' },
    { id: 'master', es: 'Grand Estates & Presidenciales', en: 'Master Estates' },
  ];

  const filteredVillas = VILLAS.filter((v) => {
    if (activeCategory === 'ocean') return v.category === 'ocean';
    if (activeCategory === 'dunes') return v.category === 'dunes' || v.category === 'garden';
    if (activeCategory === 'master') return v.category === 'master';
    return true;
  });

  const handleOpenDetail = (villa: Villa) => {
    setSelectedVilla(villa);
  };

  const handleQuickBook = (villa: Villa, e: React.MouseEvent) => {
    e.stopPropagation();
    setTargetVillaId(villa.id);
    setBookingOpen(true);
  };

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#0A0B0D] text-[#F5F2EB] min-h-screen">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-12">
        {/* PAGE HEADER */}
        <div className="space-y-4 max-w-3xl">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#D8CFBC] font-mono">
            {lang === 'es' ? 'Colección Residencial AURA' : 'AURA Residential Collection'}
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-light tracking-tight text-white leading-[1.05]">
            {lang === 'es' ? 'Doce Santuarios de Autor' : 'Twelve Standalone Sanctuaries'}
          </h1>
          <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
            {lang === 'es'
              ? 'Arquitectura escultórica concebida en travertino, hormigón crudo y nogal. Cada villa cuenta con piscina privada temperada, amplias terrazas panorámicas y servicio de host residencial dedicado las 24 horas.'
              : 'Sculptural architecture crafted in honed travertine, architectural concrete, and aged walnut. Every villa offers a private heated plunge pool, sweeping terraces, and 24/7 dedicated residential butler service.'}
          </p>
        </div>

        {/* CATEGORY FILTER TABS */}
        <div className="flex items-center gap-4 sm:gap-8 border-b border-white/10 pb-3 overflow-x-auto no-scrollbar">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative pb-2 uppercase tracking-wider text-xs transition-colors cursor-pointer whitespace-nowrap ${
                  isActive ? 'text-white font-bold' : 'text-white/50 hover:text-white/80'
                }`}
              >
                <span>{lang === 'es' ? cat.es : cat.en}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeCatalogTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D8CFBC]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* VILLAS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredVillas.map((villa) => {
            const regularRateUsd = Math.round(villa.nightlyRateUsd * 1.3);
            const directRateUsd = villa.nightlyRateUsd;
            const installmentUsd = Math.round(directRateUsd / 12);

            const displayRegular =
              currency === 'PEN'
                ? `S/ ${Math.round(regularRateUsd * exchangeRate).toLocaleString('es-PE')}`
                : `$${regularRateUsd} USD`;

            const displayDirect =
              currency === 'PEN'
                ? `S/ ${Math.round(directRateUsd * exchangeRate).toLocaleString('es-PE')}`
                : `$${directRateUsd} USD`;

            const displayInstallment =
              currency === 'PEN'
                ? `S/ ${Math.round(installmentUsd * exchangeRate).toLocaleString('es-PE')}`
                : `$${installmentUsd}`;

            return (
              <div
                key={villa.id}
                onClick={() => handleOpenDetail(villa)}
                className="group bg-[#121316] border border-white/10 hover:border-white/30 rounded-xl overflow-hidden transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={villa.heroImage}
                    alt={villa.name[lang]}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-[0.88]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                  {/* Category Pill Tag Replacement: clean subtle text */}
                  <div className="absolute top-4 left-4 text-[9px] font-mono uppercase tracking-widest text-white/90 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded">
                    {villa.category === 'ocean'
                      ? (lang === 'es' ? 'Frente al Océano' : 'Oceanfront')
                      : villa.category === 'master'
                      ? (lang === 'es' ? 'Gran Residencia' : 'Grand Estate')
                      : (lang === 'es' ? 'Dunas & Desierto' : 'Desert & Dunes')}
                  </div>

                  {/* Floorplan Preview Tag */}
                  <div className="absolute bottom-4 left-4 right-4 text-[11px] text-white/80 font-light truncate">
                    {villa.floorplanNote[lang]}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2">
                    <h2 className="font-editorial text-2xl font-light text-white group-hover:text-[#D8CFBC] transition-colors">
                      {villa.name[lang]}
                    </h2>
                    <p className="text-xs text-white/60 font-light leading-relaxed">
                      {villa.tagline[lang]}
                    </p>
                  </div>

                  {/* Key Specs */}
                  <div className="grid grid-cols-3 gap-3 py-3 border-y border-white/10 text-xs text-white/80">
                    <div className="flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5 text-[#D8CFBC]" />
                      <span>{villa.areaSqM} m²</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#D8CFBC]" />
                      <span>{villa.guestsMax} {lang === 'es' ? 'huéspedes' : 'guests'}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Bed className="w-3.5 h-3.5 text-[#D8CFBC]" />
                      <span>{villa.bedrooms} {villa.bedrooms > 1 ? 'suites' : 'suite'}</span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-1.5 text-xs text-white/70">
                    {villa.features[lang].slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#25D366] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Pricing & Booking */}
                  <div className="pt-3 border-t border-white/10 flex items-end justify-between">
                    <div>
                      <span className="text-[10px] text-white/40 line-through block">
                        {displayRegular}
                      </span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-xl font-bold font-mono text-white">
                          {displayDirect}
                        </span>
                        <span className="text-[11px] text-white/50">
                          /{lang === 'es' ? 'noche' : 'night'}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#D8CFBC] font-mono block mt-0.5">
                        {lang === 'es'
                          ? `o 12 cuotas de ${displayInstallment} sin interés`
                          : `or 12 interest-free installments of ${displayInstallment}`}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenDetail(villa);
                        }}
                        className="py-2 px-3 rounded-lg border border-white/20 hover:border-white/50 text-white text-[11px] font-medium transition-colors"
                      >
                        {lang === 'es' ? 'Ver Detalles' : 'Details'}
                      </button>

                      <button
                        type="button"
                        onClick={(e) => handleQuickBook(villa, e)}
                        className="py-2 px-4 rounded-lg bg-white text-black hover:bg-[#D8CFBC] text-[11px] uppercase tracking-wider font-bold transition-all flex items-center gap-1 shadow-md"
                      >
                        <span>{lang === 'es' ? 'Reservar' : 'Book'}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* COMPARISON SPEC TABLE */}
        <div className="pt-12 border-t border-white/10 space-y-6">
          <div className="space-y-1">
            <h3 className="font-editorial text-2xl font-light text-white">
              {lang === 'es' ? 'Matriz Comparativa de Santuarios' : 'Sanctuary Comparison Matrix'}
            </h3>
            <p className="text-xs text-white/60">
              {lang === 'es'
                ? 'Todos los santuarios incluyen desayuno de autor en villa, host privado y acceso al circuito hidrotermal.'
                : 'All sanctuaries include in-villa artisanal breakfast, dedicated butler, and full thermal circuit access.'}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/20 text-white/50 uppercase tracking-wider font-mono text-[10px]">
                  <th className="py-3 px-4">{lang === 'es' ? 'Villa' : 'Villa'}</th>
                  <th className="py-3 px-4">{lang === 'es' ? 'Superficie' : 'Size'}</th>
                  <th className="py-3 px-4">{lang === 'es' ? 'Capacidad' : 'Guests'}</th>
                  <th className="py-3 px-4">{lang === 'es' ? 'Piscina Privada' : 'Private Plunge'}</th>
                  <th className="py-3 px-4">{lang === 'es' ? 'Host Residente' : 'Butler'}</th>
                  <th className="py-3 px-4">{lang === 'es' ? 'Tarifa Directa' : 'Direct Rate'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {VILLAS.map((villa) => (
                  <tr key={villa.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4 font-medium text-white">{villa.name[lang]}</td>
                    <td className="py-3.5 px-4 font-mono">{villa.areaSqM} m²</td>
                    <td className="py-3.5 px-4">{villa.guestsMax} {lang === 'es' ? 'pax' : 'guests'}</td>
                    <td className="py-3.5 px-4 text-[#25D366]">{lang === 'es' ? 'Temperada 32°C' : 'Heated 32°C'}</td>
                    <td className="py-3.5 px-4">{lang === 'es' ? '24 Horas Dedicado' : '24/7 Dedicated'}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-white">
                      {currency === 'PEN'
                        ? `S/ ${Math.round(villa.nightlyRateUsd * exchangeRate).toLocaleString('es-PE')}`
                        : `$${villa.nightlyRateUsd} USD`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* BANK FINANCING FOOTER BAR */}
        <div className="p-6 rounded-xl bg-[#121316] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-white block">
              {lang === 'es' ? '¿Deseas financiar tu reserva en cuotas?' : 'Prefer to finance in installments?'}
            </span>
            <span className="text-[11px] text-white/60 block">
              {lang === 'es'
                ? 'Paga hasta en 12 cuotas sin intereses con BCP, Interbank, BBVA, Diners Club y Scotiabank.'
                : 'Pay in up to 12 zero-interest installments with official Peruvian credit cards.'}
            </span>
          </div>
          <BankBadgesRow />
        </div>
      </div>
    </div>
  );
};
