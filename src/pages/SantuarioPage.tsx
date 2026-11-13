import React from 'react';
import { Utensils, Droplets, Compass, MessageCircle, ArrowRight, Check } from 'lucide-react';
import { useAura } from '../context/AuraContext';

export const SantuarioPage: React.FC = () => {
  const { lang, buildWhatsAppUrl, setBookingOpen } = useAura();

  const handleConciergeInquiry = (subject: string) => {
    const text =
      lang === 'es'
        ? `Hola AURA Concierge, deseo información y reservar la experiencia: "${subject}".`
        : `Hello AURA Concierge, I would like to inquire and reserve the experience: "${subject}".`;
    window.open(buildWhatsAppUrl(text), '_blank');
  };

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#0A0B0D] text-[#F5F2EB] min-h-screen">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-20">
        {/* HEADER */}
        <div className="space-y-4 max-w-3xl">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#D8CFBC] font-mono">
            {lang === 'es' ? 'La Experiencia AURA' : 'The AURA Experience'}
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-light tracking-tight text-white leading-[1.05]">
            {lang === 'es' ? 'El Santuario · Materia, Fuego & Mareas' : 'The Sanctuary · Matter, Fire & Tides'}
          </h1>
          <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
            {lang === 'es'
              ? 'Concebido como un refugio de introspección profunda. La arquitectura no compite con el paisaje: se funde con las dunas de arena cobriza y el horizonte infinito del Pacífico sur.'
              : 'Conceived as a sanctuary of deep introspection. Architecture that harmonizes with raw travertine, sweeping copper dunes, and the untamed Pacific horizon.'}
          </p>
        </div>

        {/* 1. GASTRONOMÍA: FUEGO & ORIGEN */}
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2">
                <Utensils className="w-4 h-4 text-[#D8CFBC]" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D8CFBC]">
                  01 / {lang === 'es' ? 'Alta Gastronomía Marina & Fuego' : 'Coastal Fire Gastronomy'}
                </span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-light text-white leading-tight">
                {lang === 'es' ? 'Restaurante Fuego & Origen' : 'Fuego & Origen Restaurant'}
              </h2>
              <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
                {lang === 'es'
                  ? 'Una oda al producto marino fresco de la Reserva de Paracas y a la cocción ancestral sobre brasas de carbón de quebracho y hornos de arena caliente.'
                  : 'A tribute to the pristine marine bounty of the Paracas reserve and ancestral open-fire ember cooking over desert wood and coastal stones.'}
              </p>

              <div className="space-y-2 py-3 border-y border-white/10 text-xs text-white/80">
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#25D366] shrink-0 mt-0.5" />
                  <span>{lang === 'es' ? 'Pesca del día provista por pescadores artesanales de la caleta' : 'Daily catch sourced directly from local artisanal fishermen'}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#25D366] shrink-0 mt-0.5" />
                  <span>{lang === 'es' ? 'Cava subterránea con más de 250 etiquetas de vinos orgánicos y biodinámicos' : 'Subterranean cellar housing 250+ organic and biodynamic labels'}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#25D366] shrink-0 mt-0.5" />
                  <span>{lang === 'es' ? 'Cena privada en villa servida por el Chef Ejecutivo' : 'Private in-villa multi-course dinner with resident Executive Chef'}</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => handleConciergeInquiry('Reserva Mesa Restaurante Fuego & Origen')}
                  className="py-2.5 px-5 rounded-lg bg-white text-black hover:bg-[#D8CFBC] text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>{lang === 'es' ? 'Reservar Mesa o Cena en Villa' : 'Reserve Table or In-Villa Dinner'}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 aspect-[16/11] rounded-2xl overflow-hidden border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=85"
                alt="Fuego & Origen"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 2. WELLNESS & EL BAÑO TERMAL */}
        <div className="space-y-8 pt-10 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 aspect-[16/11] rounded-2xl overflow-hidden border border-white/10 order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85"
                alt="El Baño Termal"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-4 order-1 lg:order-2">
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-[#D8CFBC]" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D8CFBC]">
                  02 / {lang === 'es' ? 'Hidroterapia & Sanación Sonora' : 'Thermal Bathhouse & Sound Healing'}
                </span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-light text-white leading-tight">
                {lang === 'es' ? 'El Baño Termal & Océano 432Hz' : 'The Thermal Bathhouse & 432Hz Sound'}
              </h2>
              <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
                {lang === 'es'
                  ? 'Inspirado en los rituales de purificación antiguos. Pozas monolíticas de contraste térmico a 38°C y 14°C, sauna seco de cedro aromático y sesiones de sanación acústica afinadas a 432Hz.'
                  : 'Inspired by ancestral purification rites. Monolithic contrast mineral pools (38°C and 14°C), aromatic cedar dry sauna, and acoustic healing sound baths tuned precisely to 432Hz.'}
              </p>

              <div className="space-y-2 py-3 border-y border-white/10 text-xs text-white/80">
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#25D366] shrink-0 mt-0.5" />
                  <span>{lang === 'es' ? 'Circuito termal de contraste con agua mineralizada de manantial' : 'Thermal contrast circuit with natural mineralized spring waters'}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#25D366] shrink-0 mt-0.5" />
                  <span>{lang === 'es' ? 'Sesiones privadas de Sound Healing con cuencos de cuarzo y gongs' : 'Private acoustic sound baths with pure quartz singing bowls and gongs'}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#25D366] shrink-0 mt-0.5" />
                  <span>{lang === 'es' ? 'Rituales corporales con piedras volcánicas calientes y aceites botánicos' : 'Hot volcanic stone body rituals with desert botanical extracts'}</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => handleConciergeInquiry('Reserva Circuito Termal & Spa')}
                  className="py-2.5 px-5 rounded-lg bg-white text-black hover:bg-[#D8CFBC] text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>{lang === 'es' ? 'Consultar Carta Spa & Turnos' : 'Inquire Spa Menu & Sessions'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3. EXPEDICIONES DE AUTOR */}
        <div className="space-y-8 pt-10 border-t border-white/10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#D8CFBC]" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#D8CFBC]">
                03 / {lang === 'es' ? 'Expediciones Privadas' : 'Private Expeditions'}
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-light text-white leading-tight">
              {lang === 'es' ? 'El Territorio de Paracas' : 'The Paracas Territory'}
            </h2>
            <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
              {lang === 'es'
                ? 'Acceso privilegiado a los parajes más vírgenes y protegidos de la costa peruana con guías naturalistas de expedición.'
                : 'Privileged access to the most untamed marine and desert reserves of the Peruvian coast accompanied by resident naturalist guides.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#121316] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85"
                  alt="Yate Privado a Islas Ballestas"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 space-y-2">
                <h4 className="text-sm font-semibold text-white">
                  {lang === 'es' ? 'Yate Privado a Islas Ballestas' : 'Private Yacht to Ballestas Islands'}
                </h4>
                <p className="text-xs text-white/60 font-light leading-relaxed">
                  {lang === 'es'
                    ? 'Navegación exclusiva para avistar pingüinos de Humboldt, lobos marinos y aves guaneras sin aglomeraciones.'
                    : 'Exclusive charter to observe Humboldt penguins, sea lions, and marine biodiversity in absolute seclusion.'}
                </p>
              </div>
            </div>

            <div className="bg-[#121316] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=85"
                  alt="Sunset Picnic en Dunas Vírgenes"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 space-y-2">
                <h4 className="text-sm font-semibold text-white">
                  {lang === 'es' ? 'Sunset Picnic en Dunas Vírgenes' : 'Virgin Dunes Sunset Picnic'}
                </h4>
                <p className="text-xs text-white/60 font-light leading-relaxed">
                  {lang === 'es'
                    ? 'Campamento efímero con alfombras bereberes, cojines de lino, fogata y maridaje de pisco sour al atardecer.'
                    : 'Pop-up desert lounge with linen pillows, open firepit, artisanal cheeses, and signature sunset pisco sour.'}
                </p>
              </div>
            </div>

            <div className="bg-[#121316] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=85"
                  alt="Sobrevuelo Líneas de Nazca"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 space-y-2">
                <h4 className="text-sm font-semibold text-white">
                  {lang === 'es' ? 'Sobrevuelo a las Líneas de Nazca' : 'Flight over the Nazca Lines'}
                </h4>
                <p className="text-xs text-white/60 font-light leading-relaxed">
                  {lang === 'es'
                    ? 'Vuelo privado desde el Aeródromo de Pisco sobre los misteriosos geoglifos milenarios de la cultura Nazca.'
                    : 'Private flight departure from Pisco airport over the ancient enigmatic geoglyphs of the Nazca civilization.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA TO BOOK STAY */}
        <div className="p-8 sm:p-12 rounded-2xl bg-[#121316] border border-white/15 text-center space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#D8CFBC] block">
            {lang === 'es' ? 'Vive la Experiencia AURA' : 'Experience AURA Sanctuary'}
          </span>
          <h3 className="font-editorial text-3xl sm:text-5xl font-light text-white">
            {lang === 'es' ? 'Reserva tu Santuario Privado' : 'Reserve Your Standalone Sanctuary'}
          </h3>
          <p className="text-xs sm:text-sm text-white/70 max-w-xl mx-auto font-light leading-relaxed">
            {lang === 'es'
              ? 'Con 15% de descuento directo para miembros del club y hasta 12 cuotas sin intereses.'
              : 'With 15% direct discount for club members and up to 12 interest-free installments.'}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="py-3 px-8 rounded-lg bg-white text-black hover:bg-[#D8CFBC] text-xs font-bold uppercase tracking-widest transition-all shadow-md inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{lang === 'es' ? 'Ver Disponibilidad de Villas' : 'Check Villa Availability'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
