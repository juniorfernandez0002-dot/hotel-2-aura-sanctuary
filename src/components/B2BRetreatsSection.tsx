import React, { useState } from 'react';
import { Briefcase, Heart, Building2, Download, Check, Sparkles } from 'lucide-react';
import { useAura } from '../context/AuraContext';
import { WhatsAppLogo } from './SocialIcons';

interface EventTypeOption {
  id: string;
  nameEs: string;
  nameEn: string;
  baseRatePerPersonNightUsd: number;
  icon: React.ReactNode;
  descEs: string;
  descEn: string;
}

const EVENT_TYPES: EventTypeOption[] = [
  {
    id: 'executive',
    nameEs: 'Directorio Ejecutivo & Cumbre',
    nameEn: 'Executive Boardroom Summit',
    baseRatePerPersonNightUsd: 380,
    icon: <Briefcase className="w-3.5 h-3.5 text-[#B87333]" />,
    descEs: 'Espacio blindado de alta privacidad con conectividad simétrica y sala plenaria.',
    descEn: 'High-seclusion boardroom sanctuary with gigabit connectivity and plenary salon.',
  },
  {
    id: 'wellness',
    nameEs: 'Retiro Corporativo & Wellness',
    nameEn: 'Corporate Wellness & Retreat',
    baseRatePerPersonNightUsd: 340,
    icon: <Sparkles className="w-3.5 h-3.5 text-[#B87333]" />,
    descEs: 'Reconexión estratégica de equipos con baños termales, yoga y expediciones.',
    descEn: 'Strategic team alignment with thermal circuits, sunrise yoga, and desert outings.',
  },
  {
    id: 'wedding',
    nameEs: 'Boda Íntima de Destino',
    nameEn: 'Intimate Destination Wedding',
    baseRatePerPersonNightUsd: 460,
    icon: <Heart className="w-3.5 h-3.5 text-[#E6007E]" />,
    descEs: 'Ceremonia frente al Pacífico, cena de gala en la arena y villas para invitados.',
    descEn: 'Oceanfront sunset ceremony, candlelight beach banquet, and luxury villas.',
  },
  {
    id: 'buyout',
    nameEs: 'Alquiler Exclusivo Completo',
    nameEn: 'Full Sanctuary Private Buyout',
    baseRatePerPersonNightUsd: 520,
    icon: <Building2 className="w-3.5 h-3.5 text-[#B87333]" />,
    descEs: 'Cierre total del hotel: 12 villas privadas, staff exclusivo y seguridad 24/7.',
    descEn: 'Complete sanctuary closure: 12 standalone villas, private staff, and 24/7 security.',
  },
];

export const B2BRetreatsSection: React.FC = () => {
  const { lang, currency, exchangeRate, buildWhatsAppUrl, showToast } = useAura();

  const [selectedType, setSelectedType] = useState<string>('executive');
  const [guestsCount, setGuestsCount] = useState<number>(20);
  const [nightsCount, setNightsCount] = useState<number>(3);
  const [cateringPlan, setCateringPlan] = useState<'continental' | 'half' | 'full'>('full');

  const activeEvent = EVENT_TYPES.find((e) => e.id === selectedType) || EVENT_TYPES[0];

  let cateringAddonUsd = 60;
  if (cateringPlan === 'half') cateringAddonUsd = 110;
  if (cateringPlan === 'full') cateringAddonUsd = 160;

  const totalPerPersonPerNight = activeEvent.baseRatePerPersonNightUsd + cateringAddonUsd;
  const totalEstimatedUsd = totalPerPersonPerNight * guestsCount * nightsCount;
  const totalEstimatedPen = Math.round(totalEstimatedUsd * exchangeRate);

  const displayTotal =
    currency === 'PEN'
      ? `S/ ${totalEstimatedPen.toLocaleString('es-PE')}`
      : `$${totalEstimatedUsd.toLocaleString('en-US')} USD`;

  const handleWhatsAppQuote = () => {
    const text =
      lang === 'es'
        ? `Hola AURA Sanctuary Corporativo, deseo cotizar formalmente un evento "${activeEvent.nameEs}" para ${guestsCount} personas y ${nightsCount} noches. Total estimado: ${displayTotal}.`
        : `Hello AURA Sanctuary Events, I would like a quote for "${activeEvent.nameEn}" for ${guestsCount} guests and ${nightsCount} nights. Estimated total: ${displayTotal}.`;
    window.open(buildWhatsAppUrl(text), '_blank');
  };

  const handleDownloadBrochure = () => {
    showToast(
      lang === 'es'
        ? 'Dossier Corporativo AURA descargado en PDF.'
        : 'AURA Corporate Dossier downloaded as PDF.'
    );
  };

  return (
    <section id="b2b" className="py-16 sm:py-20 px-6 sm:px-10 bg-[#0E0F12] text-[#F5F2EB] relative overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D8CFBC] font-medium block mb-2">
              05 / {lang === 'es' ? 'Eventos & Corporativo' : 'Corporate & Private Retreats'}
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-light tracking-tight text-[#F5F2EB]">
              {lang === 'es' ? 'Retiros de Alta Dirección & Bodas' : 'Executive Summits & Private Weddings'}
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-[13px] text-[#EAE5D9]/70 font-light leading-relaxed">
            {lang === 'es'
              ? 'Un entorno imperturbable para deliberaciones estratégicas, juntas de directorio y bodas exclusivas de destino con total confidencialidad.'
              : 'An unyielding sanctuary for strategic alignment, corporate buyouts, and destination weddings with uncompromising discretion.'}
          </p>
        </div>

        {/* INTERACTIVE ESTIMATOR CONTAINER (Compact & Balanced) */}
        <div className="bg-[#14161A] border border-white/15 rounded-2xl p-5 sm:p-7 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* LEFT: CONTROLS */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Event Type Tabs */}
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-[#D8CFBC] font-semibold block">
                {lang === 'es' ? '1. Tipo de Encuentro:' : '1. Event Typology:'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {EVENT_TYPES.map((type) => {
                  const isSelected = type.id === selectedType;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setSelectedType(type.id)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-white/10 border-white text-white shadow-sm'
                          : 'bg-white/[0.02] border-white/10 text-[#EAE5D9]/70 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        {type.icon}
                        <span className="font-bold text-xs text-white">
                          {lang === 'es' ? type.nameEs : type.nameEn}
                        </span>
                      </div>
                      <p className="text-[10px] font-light leading-snug line-clamp-2">
                        {lang === 'es' ? type.descEs : type.descEn}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Number of Guests Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[9px] uppercase tracking-widest text-[#D8CFBC] font-semibold">
                  {lang === 'es' ? '2. Asistentes / Huéspedes:' : '2. Attendees / Guests:'}
                </span>
                <span className="font-mono text-sm font-bold text-white">
                  {guestsCount} {lang === 'es' ? 'Personas' : 'Guests'}
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="60"
                step="5"
                value={guestsCount}
                onChange={(e) => setGuestsCount(Number(e.target.value))}
                className="w-full accent-white h-1.5 bg-white/20 rounded cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-[#D8CFBC]/60 font-mono">
                <span>10 pax</span>
                <span>30 pax</span>
                <span>60 pax (Buyout)</span>
              </div>
            </div>

            {/* 3. Number of Nights */}
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-[#D8CFBC] font-semibold block">
                {lang === 'es' ? '3. Noches de Estadía:' : '3. Stay Duration:'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setNightsCount(n)}
                    className={`py-2 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                      nightsCount === n
                        ? 'bg-white text-[#121316] border-white shadow-sm'
                        : 'bg-white/[0.03] text-white border-white/15 hover:border-white/30'
                    }`}
                  >
                    {n} {lang === 'es' ? 'Noches' : 'Nights'}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Catering Plan */}
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-[#D8CFBC] font-semibold block">
                {lang === 'es' ? '4. Régimen Gastronómico:' : '4. Culinary Plan:'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setCateringPlan('continental')}
                  className={`p-2.5 rounded-lg border text-left text-xs transition-all cursor-pointer ${
                    cateringPlan === 'continental'
                      ? 'bg-white/10 border-white text-white'
                      : 'bg-white/[0.03] border-white/10 text-[#EAE5D9]/70 hover:border-white/25'
                  }`}
                >
                  <span className="font-bold block text-white text-[10px]">
                    {lang === 'es' ? 'Desayuno & Break' : 'Breakfast & Break'}
                  </span>
                  <span className="text-[9px] text-[#D8CFBC]">+$60 USD/p</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCateringPlan('half')}
                  className={`p-2.5 rounded-lg border text-left text-xs transition-all cursor-pointer ${
                    cateringPlan === 'half'
                      ? 'bg-white/10 border-white text-white'
                      : 'bg-white/[0.03] border-white/10 text-[#EAE5D9]/70 hover:border-white/25'
                  }`}
                >
                  <span className="font-bold block text-white text-[10px]">
                    {lang === 'es' ? 'Media Pensión' : 'Half Board'}
                  </span>
                  <span className="text-[9px] text-[#D8CFBC]">+$110 USD/p</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCateringPlan('full')}
                  className={`p-2.5 rounded-lg border text-left text-xs transition-all cursor-pointer ${
                    cateringPlan === 'full'
                      ? 'bg-white/10 border-white text-white'
                      : 'bg-white/[0.03] border-white/10 text-[#EAE5D9]/70 hover:border-white/25'
                  }`}
                >
                  <span className="font-bold block text-white text-[10px]">
                    {lang === 'es' ? 'Pensión Completa' : 'Full Signature'}
                  </span>
                  <span className="text-[9px] text-[#D8CFBC]">+$160 USD/p</span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: ESTIMATE BREAKDOWN & CTAS */}
          <div className="lg:col-span-5 bg-[#0E0F12] border border-white/15 rounded-xl p-5 space-y-4">
            <div className="pb-3 border-b border-white/10">
              <span className="text-[9px] uppercase tracking-widest text-[#D8CFBC] font-semibold block mb-0.5">
                {lang === 'es' ? 'COTIZACIÓN ESTIMADA' : 'ESTIMATED PROPOSAL'}
              </span>
              <h3 className="font-bold text-sm text-white">
                {lang === 'es' ? activeEvent.nameEs : activeEvent.nameEn}
              </h3>
            </div>

            <div className="space-y-2">
              <span className="text-[9px] uppercase tracking-wider text-[#D8CFBC]/80 font-bold block">
                {lang === 'es' ? 'Incluido en la Propuesta:' : 'Included In Proposal:'}
              </span>
              <ul className="space-y-1.5 text-[11px] text-[#EAE5D9]/85">
                <li className="flex items-center gap-2">
                  <Check className="w-3 h-3 text-[#25D366] shrink-0" />
                  <span>
                    {lang === 'es'
                      ? `Villas privadas (${guestsCount} personas)`
                      : `Private villas (${guestsCount} guests)`}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3 h-3 text-[#25D366] shrink-0" />
                  <span>
                    {lang === 'es'
                      ? 'Salón plenario con fibra simétrica 1 Gbps'
                      : 'Boardroom with 1 Gbps fiber'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3 h-3 text-[#25D366] shrink-0" />
                  <span>
                    {lang === 'es'
                      ? 'Coordinador de eventos dedicado 24/7'
                      : 'Dedicated 24/7 event manager'}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3 h-3 text-[#25D366] shrink-0" />
                  <span>
                    {lang === 'es'
                      ? 'Acceso exclusivo al santuario termal'
                      : 'Exclusive access to bathhouse'}
                  </span>
                </li>
              </ul>
            </div>

            {/* Total Price */}
            <div className="bg-white/[0.04] rounded-xl p-3.5 border border-white/10 space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-[#D8CFBC]">
                <span>{guestsCount} pax &middot; {nightsCount} noches</span>
                <span className="text-[10px] font-mono">${totalPerPersonPerNight}/p/n</span>
              </div>
              <div className="pt-1.5 border-t border-white/10 flex items-baseline justify-between">
                <span className="text-[10px] uppercase tracking-wider text-[#D8CFBC] font-bold">
                  {lang === 'es' ? 'Total Estimado:' : 'Total Estimate:'}
                </span>
                <span className="font-editorial text-2xl sm:text-3xl font-bold text-white">
                  {displayTotal}
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={handleWhatsAppQuote}
                className="w-full py-3 rounded-lg bg-white hover:bg-[#D8CFBC] text-[#121316] text-[10px] uppercase tracking-widest font-black transition-all cursor-pointer shadow-md hover:scale-[1.01] flex items-center justify-center gap-2"
              >
                <WhatsAppLogo className="w-3.5 h-3.5" variant="color" />
                <span>{lang === 'es' ? 'Cotizar vía WhatsApp' : 'Quote on WhatsApp'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadBrochure}
                className="w-full py-2.5 rounded-lg border border-white/20 hover:border-white text-white text-[10px] uppercase tracking-wider font-bold transition-all cursor-pointer hover:bg-white/5 flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5 text-[#D8CFBC]" />
                <span>{lang === 'es' ? 'Descargar Dossier PDF' : 'Download Dossier PDF'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
