import React, { useState, useEffect } from 'react';
import { useAura } from '../context/AuraContext';
import { Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import { BankBadgesRow } from './OfficialBankBadges';

export const AuraCampaignBanner: React.FC = () => {
  const { lang, setBookingOpen } = useAura();

  const [timeLeft, setTimeLeft] = useState({
    days: 4,
    hours: 11,
    minutes: 42,
    seconds: 18,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-8 max-w-6xl mx-auto">
      <div className="relative rounded-2xl overflow-hidden shadow-xl border border-white/15 bg-gradient-to-br from-[#16171B] via-[#0F1013] to-[#0A0B0D]">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#E6007E]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#B87333]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* LEFT: TITLE & COUNTDOWN */}
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#E6007E] font-bold block">
                {lang === 'es' ? 'CAMPAÑA OFICIAL 2026' : 'OFFICIAL CAMPAIGN 2026'}
              </span>
              <h3 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white uppercase leading-none">
                CYBER <br />
                <span className="font-serif italic text-[#D8CFBC] font-normal lowercase text-2xl sm:text-3.5xl">
                  aura sanctuary
                </span>
              </h3>
              <p className="text-[11px] sm:text-xs text-[#EAE5D9]/75 font-light leading-relaxed pt-1">
                {lang === 'es'
                  ? 'Tarifas privadas con descuento monumental para estadías reservadas antes de fin de mes.'
                  : 'Monumental private rates for exclusive stays booked before the end of the month.'}
              </p>
            </div>

            {/* Countdown Timer */}
            <div className="pt-2 border-t border-white/10">
              <div className="flex items-center gap-1.5 mb-1.5 text-[9px] uppercase tracking-widest text-[#D8CFBC] font-medium">
                <Clock className="w-3 h-3 text-[#E6007E]" />
                <span>{lang === 'es' ? 'Oferta finaliza en:' : 'Offer expires in:'}</span>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center max-w-xs">
                <div className="bg-white/5 border border-white/10 rounded-lg py-1 px-1">
                  <span className="font-mono text-base sm:text-lg font-bold text-white block">
                    {String(timeLeft.days).padStart(2, '0')}
                  </span>
                  <span className="text-[8px] uppercase tracking-wider text-[#D8CFBC]/70">
                    {lang === 'es' ? 'Días' : 'Days'}
                  </span>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg py-1 px-1">
                  <span className="font-mono text-base sm:text-lg font-bold text-white block">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </span>
                  <span className="text-[8px] uppercase tracking-wider text-[#D8CFBC]/70">
                    {lang === 'es' ? 'Horas' : 'Hours'}
                  </span>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg py-1 px-1">
                  <span className="font-mono text-base sm:text-lg font-bold text-white block">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </span>
                  <span className="text-[8px] uppercase tracking-wider text-[#D8CFBC]/70">
                    {lang === 'es' ? 'Min' : 'Mins'}
                  </span>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-lg py-1 px-1">
                  <span className="font-mono text-base sm:text-lg font-bold text-[#E6007E] block">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </span>
                  <span className="text-[8px] uppercase tracking-wider text-[#D8CFBC]/70">
                    {lang === 'es' ? 'Seg' : 'Secs'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: COMPACT COMMERCIAL CARD */}
          <div className="lg:col-span-7 bg-[#121316]/95 border border-white/15 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#D8CFBC] font-semibold block mb-0.5">
                  {lang === 'es' ? 'DESCUENTO DIRECTO' : 'DIRECT DISCOUNT'}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-editorial text-4xl sm:text-5xl font-bold text-white leading-none">
                    50%
                  </span>
                  <div>
                    <span className="text-base font-bold text-[#E6007E] block leading-tight">
                      {lang === 'es' ? 'DTO. WEB' : 'OFF'}
                    </span>
                    <span className="text-[10px] text-[#D8CFBC]/70">
                      {lang === 'es' ? 'En todas las villas' : 'On all villas'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-l-0 sm:border-l border-white/10 pl-0 sm:pl-5 space-y-0.5">
                <span className="text-[9px] uppercase tracking-widest text-[#E6007E] font-bold block">
                  {lang === 'es' ? 'BENEFICIO AURA CLUB' : 'AURA CLUB PERK'}
                </span>
                <div className="font-bold text-sm text-white">
                  +10% {lang === 'es' ? 'ADICIONAL' : 'EXTRA OFF'}
                </div>
                <p className="text-[10px] text-[#EAE5D9]/70 leading-snug">
                  {lang === 'es'
                    ? 'Con cupón AURA15 + Desayuno de cortesía'
                    : 'With code AURA15 + Free breakfast'}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#25D366]" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-white">
                  {lang === 'es' ? 'Hasta 12 cuotas sin intereses' : 'Up to 12 zero-interest installments'}
                </span>
              </div>
              <BankBadgesRow banks={['interbank', 'bcp', 'bbva', 'diners', 'scotiabank']} />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[11px] text-[#D8CFBC]/80">
                <span className="font-serif font-bold text-xs text-white">
                  prom<span className="text-[#E6007E]">perú</span>
                </span>
                <span>&middot;</span>
                <span className="text-[9px] uppercase tracking-wider">
                  {lang === 'es' ? 'Tarifa Oficial' : 'Official Rate'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-[#E6007E] hover:bg-[#c9006f] text-white text-[10px] uppercase tracking-widest font-black transition-all shadow-md hover:scale-[1.02] cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>{lang === 'es' ? 'Reservar con Cyber AURA' : 'Book Cyber Rate'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
