import React, { useState } from 'react';
import { Building2, Users, Wifi, Sparkles, MessageCircle, Check } from 'lucide-react';
import { useAura } from '../context/AuraContext';

export const B2BRetreatsPage: React.FC = () => {
  const { lang, currency, exchangeRate, buildWhatsAppUrl } = useAura();

  const [attendees, setAttendees] = useState<number>(20);
  const [nights, setNights] = useState<number>(2);
  const [eventType, setEventType] = useState<'board' | 'retreat' | 'wedding' | 'buyout'>('board');
  const [includeBar, setIncludeBar] = useState<boolean>(true);
  const [includeSpa, setIncludeSpa] = useState<boolean>(true);

  // Pricing formula for events
  const baseCostPerPersonPerNight = eventType === 'buyout' ? 580 : eventType === 'wedding' ? 420 : 360;
  const barCost = includeBar ? 90 * attendees * nights : 0;
  const spaCost = includeSpa ? 80 * attendees : 0;
  const estimatedTotalUsd = (baseCostPerPersonPerNight * attendees * nights) + barCost + spaCost;

  const displayTotal =
    currency === 'PEN'
      ? `S/ ${Math.round(estimatedTotalUsd * exchangeRate).toLocaleString('es-PE')}`
      : `$${estimatedTotalUsd.toLocaleString('en-US')} USD`;

  const handleWhatsAppRfq = () => {
    const typeLabel =
      eventType === 'board'
        ? 'Directorio Ejecutivo & Summit'
        : eventType === 'retreat'
        ? 'Retiro de Liderazgo & Bienestar'
        : eventType === 'wedding'
        ? 'Boda de Destino'
        : 'Buyout Completo de Santuario';

    const text =
      lang === 'es'
        ? `Hola AURA Concierge Corporativo, deseo cotizar formalmente un evento de tipo: ${typeLabel} para ${attendees} personas por ${nights} noches. Total estimado en simulador: ${displayTotal}.`
        : `Hello AURA B2B Concierge, I would like to request a formal quotation for: ${typeLabel} for ${attendees} attendees and ${nights} nights. Estimated total: ${displayTotal}.`;

    window.open(buildWhatsAppUrl(text), '_blank');
  };

  const venues = [
    {
      titleEs: 'Pabellón de Directorio Monolítico',
      titleEn: 'Monolithic Executive Boardroom',
      capacityEs: 'Hasta 24 directores en mesa imperial',
      capacityEn: 'Up to 24 executives in boardroom setup',
      specsEs: 'Conexión satelital Starlink simétrica (350 Mbps), pantalla 4K 85", aislamiento acústico y host dedicado.',
      specsEn: 'Dedicated Starlink satellite broadband (350 Mbps), 85" 4K display, acoustic privacy & private butler.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
    },
    {
      titleEs: 'El Anfiteatro Frente al Océano',
      titleEn: 'The Oceanfront Amphitheater',
      capacityEs: 'Hasta 80 asistentes al aire libre',
      capacityEn: 'Up to 80 attendees open-air',
      specsEs: 'Escenario tallado en travertino con vista panorámica a la bahía, iluminación arquitectónica cálida y fogatas.',
      specsEn: 'Travertine carved amphitheater facing the Pacific, warm architectural lighting and firepits.',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    },
    {
      titleEs: 'Terraza de Brasas & Dunas Vírgenes',
      titleEn: 'Dunes & Embers Sunset Terrace',
      capacityEs: 'Hasta 60 personas para cóctel y banquete',
      capacityEn: 'Up to 60 guests for cocktails & dinner',
      specsEs: 'Zona de brasas al aire libre, cata de vinos al atardecer y gastronomía marina servida bajo las estrellas.',
      specsEn: 'Open-air wood-fire kitchen, sunset sommelier flights, and celestial seaside dining.',
      image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=85',
    },
  ];

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#0A0B0D] text-[#F5F2EB] min-h-screen">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-16">
        {/* HEADER */}
        <div className="space-y-4 max-w-3xl">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#D8CFBC] font-mono">
            {lang === 'es' ? 'Corporativo & Celebraciones Privadas' : 'Corporate & Private Gatherings'}
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-light tracking-tight text-white leading-[1.05]">
            {lang === 'es' ? 'Retiros de Negocios & Bodas de Destino' : 'Executive Summits & Celebrations'}
          </h1>
          <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
            {lang === 'es'
              ? 'Espacios de alta concentración, desconexión del ruido urbano y privacidad absoluta. Diseñado para directorios de alto nivel, cumbres estratégicas, bodas íntimas o la privatización integral del santuario.'
              : 'Sanctuaries sculpted for deep focus, strategic clarity, and momentous private celebrations. Designed for C-suite retreats, board summits, destination weddings, or full resort buyouts.'}
          </p>
        </div>

        {/* 1. INTERACTIVE EVENT CALCULATOR */}
        <div className="p-6 sm:p-10 rounded-2xl bg-[#121316] border border-white/10 shadow-2xl space-y-8">
          <div className="flex items-center gap-2.5 pb-4 border-b border-white/10">
            <Building2 className="w-5 h-5 text-[#D8CFBC]" />
            <h2 className="font-editorial text-2xl font-light text-white">
              {lang === 'es' ? 'Cotizador Estimado de Retiro / Evento' : 'Interactive Event Quotation Tool'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Controls */}
            <div className="lg:col-span-7 space-y-6 text-xs">
              {/* Event Typology */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-white/50 font-mono block">
                  {lang === 'es' ? '1. Tipo de Evento / Encuentro' : '1. Event Typology'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setEventType('board')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      eventType === 'board'
                        ? 'bg-white/10 border-white text-white'
                        : 'bg-white/[0.02] border-white/10 text-white/60 hover:border-white/30'
                    }`}
                  >
                    <span className="font-semibold block text-xs">Directorio / Summit</span>
                    <span className="text-[10px] text-white/50 block mt-0.5">Tecnología Starlink & privacidad</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEventType('retreat')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      eventType === 'retreat'
                        ? 'bg-white/10 border-white text-white'
                        : 'bg-white/[0.02] border-white/10 text-white/60 hover:border-white/30'
                    }`}
                  >
                    <span className="font-semibold block text-xs">Retiro de Bienestar</span>
                    <span className="text-[10px] text-white/50 block mt-0.5">Yoga, termas y sound healing</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEventType('wedding')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      eventType === 'wedding'
                        ? 'bg-white/10 border-white text-white'
                        : 'bg-white/[0.02] border-white/10 text-white/60 hover:border-white/30'
                    }`}
                  >
                    <span className="font-semibold block text-xs">Boda de Destino</span>
                    <span className="text-[10px] text-white/50 block mt-0.5">Anfiteatro y banquete marino</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEventType('buyout')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      eventType === 'buyout'
                        ? 'bg-white/10 border-white text-white'
                        : 'bg-white/[0.02] border-white/10 text-white/60 hover:border-white/30'
                    }`}
                  >
                    <span className="font-semibold block text-xs">Buyout Completo</span>
                    <span className="text-[10px] text-white/50 block mt-0.5">12 villas en exclusividad total</span>
                  </button>
                </div>
              </div>

              {/* Number of Attendees Slider */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-[10px] uppercase tracking-wider text-white/50 font-mono">
                    {lang === 'es' ? '2. Número de Asistentes / Huéspedes' : '2. Number of Guests'}
                  </label>
                  <span className="font-mono text-white font-bold">{attendees} personas</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="60"
                  step="2"
                  value={attendees}
                  onChange={(e) => setAttendees(Number(e.target.value))}
                  className="w-full accent-white cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-white/40 font-mono">
                  <span>10 pax (Comité)</span>
                  <span>30 pax (Liderazgo)</span>
                  <span>60 pax (Exclusividad)</span>
                </div>
              </div>

              {/* Number of Nights Slider */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-[10px] uppercase tracking-wider text-white/50 font-mono">
                    {lang === 'es' ? '3. Duración de la Estadía' : '3. Stay Duration'}
                  </label>
                  <span className="font-mono text-white font-bold">{nights} noches</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="4"
                  value={nights}
                  onChange={(e) => setNights(Number(e.target.value))}
                  className="w-full accent-white cursor-pointer"
                />
              </div>

              {/* Inclusions Checkboxes */}
              <div className="space-y-2 pt-2">
                <label className="text-[10px] uppercase tracking-wider text-white/50 font-mono block">
                  {lang === 'es' ? '4. Inclusiones Adicionales' : '4. Additional Services'}
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer text-white/80">
                    <input
                      type="checkbox"
                      checked={includeBar}
                      onChange={(e) => setIncludeBar(e.target.checked)}
                      className="accent-white cursor-pointer"
                    />
                    <span>{lang === 'es' ? 'Barra libre de autor & piscos de colección' : 'Premium open bar & craft spirits'}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-white/80">
                    <input
                      type="checkbox"
                      checked={includeSpa}
                      onChange={(e) => setIncludeSpa(e.target.checked)}
                      className="accent-white cursor-pointer"
                    />
                    <span>{lang === 'es' ? 'Acceso al circuito hidrotermal y ritual de sound healing 432Hz' : 'Thermal bathhouse circuit & 432Hz sound bath'}</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Quote Card */}
            <div className="lg:col-span-5 bg-[#0A0B0D] border border-white/15 rounded-xl p-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-[10px] uppercase tracking-widest text-[#25D366] font-mono font-bold block">
                  {lang === 'es' ? 'Presupuesto Estimado' : 'Estimated Budget'}
                </span>

                <div>
                  <span className="text-[11px] text-white/50 block">
                    {lang === 'es' ? 'Total Referencial del Evento' : 'Total Estimated Investment'}
                  </span>
                  <div className="text-3xl font-bold font-mono text-white mt-1">
                    {displayTotal}
                  </div>
                  <span className="text-[10px] text-white/40 font-mono block mt-0.5">
                    {lang === 'es' ? `Para ${attendees} pax · ${nights} noches` : `For ${attendees} pax · ${nights} nights`}
                  </span>
                </div>

                <div className="space-y-2 text-xs text-white/70 py-3 border-y border-white/10">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>{lang === 'es' ? 'Villas privadas asignadas para el grupo' : 'Private villas allocated for the group'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>{lang === 'es' ? 'Desayuno orgánico y almuerzo ejecutivo a las brasas' : 'Organic breakfast and wood-fired executive dining'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>{lang === 'es' ? 'Uso exclusivo de sala de juntas o anfiteatro' : 'Exclusive boardroom or amphitheater buyout'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>{lang === 'es' ? 'Concierge corporativo residente dedicado 24/7' : '24/7 dedicated residential event director'}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleWhatsAppRfq}
                className="w-full py-3 px-6 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{lang === 'es' ? 'Solicitar Cotización por WhatsApp' : 'Request RFQ via WhatsApp'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 2. SPACES & VENUES SHOWCASE */}
        <div className="space-y-6">
          <div className="space-y-1">
            <h3 className="font-editorial text-2xl font-light text-white">
              {lang === 'es' ? 'Espacios Escultóricos para Eventos' : 'Architectural Spaces'}
            </h3>
            <p className="text-xs text-white/60">
              {lang === 'es' ? 'Equipados con tecnología de punta en un entorno de paz absoluta.' : 'Equipped with mission-critical connectivity within deep stillness.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {venues.map((venue, idx) => (
              <div
                key={idx}
                className="bg-[#121316] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={venue.image}
                    alt={lang === 'es' ? venue.titleEs : venue.titleEn}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#D8CFBC] block">
                      {lang === 'es' ? venue.capacityEs : venue.capacityEn}
                    </span>
                    <h4 className="text-base font-semibold text-white mt-1">
                      {lang === 'es' ? venue.titleEs : venue.titleEn}
                    </h4>
                    <p className="text-xs text-white/60 font-light mt-1.5 leading-relaxed">
                      {lang === 'es' ? venue.specsEs : venue.specsEn}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. TECH SPECS */}
        <div className="p-6 rounded-xl bg-white/[0.02] border border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-white/70">
          <div className="flex items-start gap-3">
            <Wifi className="w-4 h-4 text-[#D8CFBC] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-white block">Starlink Satelital de Alta Velocidad</span>
              <span className="text-[11px] text-white/50">350 Mbps simétricos para videollamadas corporativas globales sin interrupciones.</span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Users className="w-4 h-4 text-[#D8CFBC] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-white block">Host Residencial y Chef Dedicados</span>
              <span className="text-[11px] text-white/50">Personal exclusivo asignado para coordinar traslados, horarios y banquetes.</span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Sparkles className="w-4 h-4 text-[#D8CFBC] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-white block">Confidencialidad Garantizada</span>
              <span className="text-[11px] text-white/50">Protocolo de privacidad y discreción estricto para juntas de directorio.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
