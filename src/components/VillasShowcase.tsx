import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Maximize2, Users, Bed, Check } from 'lucide-react';
import { useAura } from '../context/AuraContext';
import { VILLAS, Villa } from '../data/villasData';
import { BankBadgesRow } from './OfficialBankBadges';

export const VillasShowcase: React.FC = () => {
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
    { id: 'all', es: 'Todas las Villas (12)', en: 'All Villas (12)' },
    { id: 'pool', es: 'Con Piscina Privada', en: 'With Private Pool' },
    { id: 'ocean', es: 'Frente al Océano', en: 'Oceanfront' },
    { id: 'residence', es: 'Residencias Familiares', en: 'Family Residences' },
  ];

  const filteredVillas = VILLAS.filter((v) => {
    if (activeCategory === 'pool') return v.id === 'dune-pool-villa' || v.id === 'horizon-cliff-residence' || v.id === 'celestial-penthouse-pavilion';
    if (activeCategory === 'ocean') return v.id === 'horizon-cliff-residence' || v.id === 'celestial-penthouse-pavilion';
    if (activeCategory === 'residence') return v.guestsMax >= 4;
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
    <section id="villas" className="py-16 sm:py-24 px-6 sm:px-10 bg-[#121316] text-[#F5F2EB] relative overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D8CFBC] font-medium block mb-2">
              02 / {lang === 'es' ? 'Colección de Villas' : 'The Villa Collection'}
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-light tracking-tight text-[#F5F2EB]">
              {lang === 'es' ? 'Doce Santuarios Privados' : 'Twelve Standalone Sanctuaries'}
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-[13px] text-[#EAE5D9]/70 font-light leading-relaxed">
            {lang === 'es'
              ? 'Espacios concebidos para el recogimiento y la contemplación. Piscinas de inmersión, 12 cuotas sin intereses y tarifas exclusivas directas.'
              : 'Sanctuaries sculpted for deep stillness. Private plunge pools, zero-interest installments, and guaranteed direct web rates.'}
          </p>
        </div>

        {/* CATEGORY FILTER TABS */}
        <div className="flex items-center gap-3 sm:gap-6 border-b border-white/10 overflow-x-auto pb-3 no-scrollbar text-xs">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative pb-2 uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer text-[11px] sm:text-xs ${
                  isActive ? 'text-white font-bold' : 'text-white/50 hover:text-white/80'
                }`}
              >
                <span>{lang === 'es' ? cat.es : cat.en}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeVillaTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D8CFBC]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* 1. FEATURED VILLA CARD (Compact & Sleek) */}
        {filteredVillas.slice(0, 1).map((villa) => {
          const regularRateUsd = Math.round(villa.nightlyRateUsd * 1.3);
          const clubRateUsd = Math.round(villa.nightlyRateUsd * 0.85);

          const displayRegular =
            currency === 'PEN'
              ? `S/ ${(regularRateUsd * exchangeRate).toLocaleString('es-PE')}`
              : `$${regularRateUsd} USD`;

          const displayDirect =
            currency === 'PEN'
              ? `S/ ${(villa.nightlyRateUsd * exchangeRate).toLocaleString('es-PE')}`
              : `$${villa.nightlyRateUsd} USD`;

          const displayClub =
            currency === 'PEN'
              ? `S/ ${(clubRateUsd * exchangeRate).toLocaleString('es-PE')}`
              : `$${clubRateUsd} USD`;

          const monthlyCuota =
            currency === 'PEN'
              ? `S/ ${(Math.round(villa.nightlyRateUsd * exchangeRate) / 12).toFixed(2)}`
              : `$${(villa.nightlyRateUsd / 12).toFixed(2)}`;

          return (
            <motion.div
              key={villa.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7 }}
              onClick={() => handleOpenDetail(villa)}
              className="group relative rounded-2xl overflow-hidden border border-white/15 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500 hover:border-white/35 shadow-xl cursor-pointer"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[400px]">
                {/* PHOTO STAGE (7 cols) */}
                <div className="lg:col-span-7 relative h-60 sm:h-72 lg:h-auto overflow-hidden">
                  <img
                    src={villa.heroImage}
                    alt={villa.name[lang]}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121316] via-transparent to-transparent lg:hidden" />
                </div>

                {/* DETAILS (5 cols) */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                  <div>
                    {/* Meta specs */}
                    <div className="flex items-center gap-3 text-[9px] uppercase tracking-widest text-[#D8CFBC] mb-2 font-mono font-medium">
                      <span className="flex items-center gap-1">
                        <Maximize2 className="w-3 h-3" />
                        {villa.areaSqM} m²
                      </span>
                      <span>&middot;</span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {villa.guestsMax} {lang === 'es' ? 'Huéspedes' : 'Guests'}
                      </span>
                      <span>&middot;</span>
                      <span className="flex items-center gap-1">
                        <Bed className="w-3 h-3" />
                        {villa.bedrooms} {lang === 'es' ? 'Dorm' : 'Bed'}
                      </span>
                    </div>

                    <h3 className="font-editorial text-2xl sm:text-3xl font-light text-[#F5F2EB] mb-1.5 group-hover:text-[#D8CFBC] transition-colors">
                      {villa.name[lang]}
                    </h3>

                    <p className="text-xs text-[#EAE5D9]/75 font-light leading-relaxed mb-4 line-clamp-2">
                      {villa.tagline[lang]}
                    </p>

                    <div className="space-y-1.5 border-t border-white/10 pt-3 text-[11px] text-[#EAE5D9]/85">
                      <div className="flex items-center gap-2">
                        <Check className="w-3 h-3 text-[#25D366] shrink-0" />
                        <span>{lang === 'es' ? 'Desayuno artesanal en villa incluido' : 'In-villa daily breakfast included'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-3 h-3 text-[#25D366] shrink-0" />
                        <span>{lang === 'es' ? '12 cuotas sin intereses con bancos oficiales' : '12 interest-free installments with partner banks'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-3 h-3 text-[#25D366] shrink-0" />
                        <span>{lang === 'es' ? 'Cancelación flexible sin penalidad 48h' : 'Flexible free cancellation up to 48h'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Pricing Breakdown & CTAs */}
                  <div className="pt-4 border-t border-white/15 space-y-3">
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 text-[10px] text-[#D8CFBC]/60">
                          <span>{lang === 'es' ? 'Temporada:' : 'Regular:'}</span>
                          <span className="line-through">{displayRegular}</span>
                        </div>
                        <div className="flex items-baseline gap-1.5 pt-0.5">
                          <span className="font-editorial text-2xl sm:text-3xl font-bold text-white leading-none">
                            {displayDirect}
                          </span>
                          <span className="text-[9px] uppercase text-[#D8CFBC]/70">
                            / {lang === 'es' ? 'noche' : 'night'}
                          </span>
                        </div>
                        <div className="text-[10px] text-[#25D366] font-bold pt-0.5">
                          {lang === 'es'
                            ? `Club: ${displayClub} (Código AURA15)`
                            : `Club: ${displayClub} (Code AURA15)`}
                        </div>
                        <div className="text-[9px] text-[#D8CFBC]/80 pt-0.5">
                          {lang === 'es'
                            ? `12 cuotas de ${monthlyCuota} / mes`
                            : `12 installments of ${monthlyCuota} / mo`}
                        </div>
                      </div>

                      <div className="shrink-0">
                        <BankBadgesRow banks={['bcp', 'interbank', 'bbva']} />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={(e) => handleQuickBook(villa, e)}
                        className="flex-1 py-2.5 rounded-lg bg-white hover:bg-[#D8CFBC] text-[#121316] text-[10px] uppercase tracking-widest font-black transition-all cursor-pointer shadow-md hover:scale-[1.01] text-center"
                      >
                        {lang === 'es' ? 'Reservar Villa' : 'Reserve Villa'}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenDetail(villa)}
                        className="px-4 py-2.5 rounded-lg border border-white/20 hover:border-white text-white text-[10px] uppercase tracking-widest font-bold transition-all cursor-pointer hover:bg-white/5 flex items-center justify-center gap-1"
                      >
                        <span>{lang === 'es' ? 'Detalles' : 'Details'}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}

        {/* 2. REMAINING VILLAS GRID (Compact 3-Cols) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVillas.slice(1).map((villa, idx) => {
            const regularRateUsd = Math.round(villa.nightlyRateUsd * 1.3);
            const clubRateUsd = Math.round(villa.nightlyRateUsd * 0.85);

            const displayRegular =
              currency === 'PEN'
                ? `S/ ${(regularRateUsd * exchangeRate).toLocaleString('es-PE')}`
                : `$${regularRateUsd} USD`;

            const displayDirect =
              currency === 'PEN'
                ? `S/ ${(villa.nightlyRateUsd * exchangeRate).toLocaleString('es-PE')}`
                : `$${villa.nightlyRateUsd} USD`;

            const displayClub =
              currency === 'PEN'
                ? `S/ ${(clubRateUsd * exchangeRate).toLocaleString('es-PE')}`
                : `$${clubRateUsd} USD`;

            const monthlyCuota =
              currency === 'PEN'
                ? `S/ ${(Math.round(villa.nightlyRateUsd * exchangeRate) / 12).toFixed(2)}`
                : `$${(villa.nightlyRateUsd / 12).toFixed(2)}`;

            return (
              <motion.div
                key={villa.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                onClick={() => handleOpenDetail(villa)}
                className="group flex flex-col justify-between rounded-2xl overflow-hidden border border-white/15 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-400 hover:border-white/35 cursor-pointer shadow-lg"
              >
                {/* PHOTO */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/40">
                  <img
                    src={villa.heroImage}
                    alt={villa.name[lang]}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-5 flex flex-col justify-between flex-1 space-y-4">
                  <div>
                    <div className="flex items-center gap-2.5 text-[9px] uppercase tracking-widest text-[#D8CFBC] mb-1.5 font-mono">
                      <span>{villa.areaSqM} m²</span>
                      <span>&middot;</span>
                      <span>{villa.guestsMax} {lang === 'es' ? 'Huéspedes' : 'Guests'}</span>
                      <span>&middot;</span>
                      <span>{villa.bedrooms} {lang === 'es' ? 'Dorm' : 'Bed'}</span>
                    </div>

                    <h3 className="font-editorial text-xl font-light text-[#F5F2EB] group-hover:text-[#D8CFBC] transition-colors mb-1.5">
                      {villa.name[lang]}
                    </h3>

                    <p className="text-xs text-[#EAE5D9]/70 font-light leading-relaxed line-clamp-2">
                      {villa.tagline[lang]}
                    </p>

                    <div className="pt-2 flex items-center gap-1.5 text-[10px] text-[#25D366]">
                      <Check className="w-3 h-3 shrink-0" />
                      <span>{lang === 'es' ? 'Desayuno en villa & Cuotas 0%' : 'In-villa breakfast & 0% installments'}</span>
                    </div>
                  </div>

                  {/* PRICE & CTAS */}
                  <div className="pt-4 border-t border-white/10 space-y-2.5">
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="text-[9px] text-[#D8CFBC]/60 line-through">
                          {displayRegular}
                        </div>
                        <div className="font-editorial text-xl font-bold text-white leading-none pt-0.5">
                          {displayDirect}
                          <span className="text-[9px] font-sans font-light text-[#D8CFBC]/70 ml-1">
                            / {lang === 'es' ? 'noche' : 'night'}
                          </span>
                        </div>
                        <div className="text-[9px] text-[#25D366] font-bold pt-0.5">
                          Club: {displayClub} (-15%)
                        </div>
                        <div className="text-[8px] text-[#D8CFBC]/70 pt-0.5">
                          12 cuotas: {monthlyCuota}/m
                        </div>
                      </div>

                      <div className="shrink-0">
                        <BankBadgesRow banks={['bcp', 'interbank']} />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={(e) => handleQuickBook(villa, e)}
                        className="py-2 rounded-lg bg-white hover:bg-[#D8CFBC] text-[#121316] text-[9px] uppercase tracking-widest font-bold transition-all cursor-pointer shadow-sm text-center"
                      >
                        {lang === 'es' ? 'Reservar' : 'Reserve'}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenDetail(villa)}
                        className="py-2 rounded-lg border border-white/20 hover:border-white text-white text-[9px] uppercase tracking-widest font-bold transition-all cursor-pointer hover:bg-white/5 flex items-center justify-center gap-1"
                      >
                        <span>{lang === 'es' ? 'Fotos' : 'Photos'}</span>
                        <ArrowUpRight className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
