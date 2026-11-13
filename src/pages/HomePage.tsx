import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bed, Users, Maximize2, Check, ArrowUpRight } from 'lucide-react';
import { useAura } from '../context/AuraContext';
import { VILLAS, Villa } from '../data/villasData';
import { HeroStage } from '../components/HeroStage';
import { AuraCampaignBanner } from '../components/AuraCampaignBanner';
import { ManifestoSection } from '../components/ManifestoSection';
import { DirectBookingGuarantee } from '../components/DirectBookingGuarantee';
import { BankBadgesRow } from '../components/OfficialBankBadges';

export const HomePage: React.FC = () => {
  const { lang, currency, exchangeRate, setSelectedVilla, setBookingOpen, setTargetVillaId } = useAura();

  const handleOpenDetail = (villa: Villa) => {
    setSelectedVilla(villa);
  };

  const handleQuickBook = (villa: Villa, e: React.MouseEvent) => {
    e.stopPropagation();
    setTargetVillaId(villa.id);
    setBookingOpen(true);
  };

  // Preview 3 flagship villas
  const featuredVillas = VILLAS.slice(0, 3);

  return (
    <div className="space-y-0">
      {/* 1. HERO WITH RESERVATION DOCK */}
      <HeroStage />

      {/* 2. CYBER CAMPAIGN BANNER WITH LIVE COUNTDOWN */}
      <AuraCampaignBanner />

      {/* 3. MANIFESTO & PHILOSOPHY */}
      <ManifestoSection />

      {/* 4. CURATED VILLAS PREVIEW (With link to dedicated Villas page) */}
      <section className="py-20 px-6 sm:px-10 bg-[#121316] text-[#F5F2EB] border-t border-white/5">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#D8CFBC] font-medium block mb-2 font-mono">
                02 / {lang === 'es' ? 'Colección Residencial' : 'Residential Collection'}
              </span>
              <h2 className="font-editorial text-3xl sm:text-5xl font-light tracking-tight text-[#F5F2EB]">
                {lang === 'es' ? 'Santuarios Seleccionados' : 'Featured Sanctuaries'}
              </h2>
            </div>
            <div className="flex flex-col items-start md:items-end gap-3">
              <p className="max-w-md text-xs sm:text-[13px] text-[#EAE5D9]/70 font-light leading-relaxed">
                {lang === 'es'
                  ? 'Cada villa cuenta con piscina privada temperada, amplias terrazas y servicio de host residencial dedicado 24/7.'
                  : 'Every sanctuary features a private heated plunge pool, extensive sun decks, and dedicated 24/7 butler service.'}
              </p>
              <Link
                to="/villas"
                className="inline-flex items-center gap-1.5 text-xs text-[#D8CFBC] hover:text-white font-medium group transition-colors"
              >
                <span>{lang === 'es' ? 'Explorar las 12 Villas Privadas' : 'Explore all 12 private villas'}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredVillas.map((villa) => {
              const regularRate = Math.round(villa.nightlyRateUsd * 1.3);
              const directRate = villa.nightlyRateUsd;

              const displayRegular =
                currency === 'PEN'
                  ? `S/ ${Math.round(regularRate * exchangeRate).toLocaleString('es-PE')}`
                  : `$${regularRate} USD`;

              const displayDirect =
                currency === 'PEN'
                  ? `S/ ${Math.round(directRate * exchangeRate).toLocaleString('es-PE')}`
                  : `$${directRate} USD`;

              return (
                <div
                  key={villa.id}
                  onClick={() => handleOpenDetail(villa)}
                  className="group bg-[#0A0B0D] border border-white/10 hover:border-white/30 rounded-xl overflow-hidden transition-all duration-300 flex flex-col justify-between cursor-pointer"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={villa.heroImage}
                      alt={villa.name[lang]}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                    
                    {/* Location Badge */}
                    <div className="absolute top-3 left-3 text-[9px] font-mono uppercase tracking-widest text-white/90 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded">
                      {villa.category === 'ocean' ? (lang === 'es' ? 'Frente al Mar' : 'Oceanfront') : (lang === 'es' ? 'Dunas & Silencio' : 'Dunes & Silence')}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-editorial text-xl font-light text-white group-hover:text-[#D8CFBC] transition-colors">
                        {villa.name[lang]}
                      </h3>
                      <p className="text-xs text-white/60 font-light mt-1.5 line-clamp-2 leading-relaxed">
                        {villa.tagline[lang]}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 py-3 border-y border-white/10 text-[11px] text-white/70">
                      <div className="flex items-center gap-1.5">
                        <Maximize2 className="w-3 h-3 text-[#D8CFBC]" />
                        <span>{villa.areaSqM} m²</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3 h-3 text-[#D8CFBC]" />
                        <span>{villa.guestsMax} {lang === 'es' ? 'huéspedes' : 'guests'}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Bed className="w-3 h-3 text-[#D8CFBC]" />
                        <span>{villa.bedrooms} {villa.bedrooms > 1 ? 'suites' : 'suite'}</span>
                      </div>
                    </div>

                    <div className="flex items-end justify-between pt-1">
                      <div>
                        <span className="text-[10px] text-white/40 line-through block">
                          {displayRegular}
                        </span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-base font-semibold text-white font-mono">
                            {displayDirect}
                          </span>
                          <span className="text-[10px] text-white/50">
                            /{lang === 'es' ? 'noche' : 'night'}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => handleQuickBook(villa, e)}
                        className="py-1.5 px-3 rounded-lg bg-white/10 hover:bg-white text-white hover:text-black text-[10px] uppercase tracking-wider font-bold transition-all cursor-pointer flex items-center gap-1"
                      >
                        <span>{lang === 'es' ? 'Reservar' : 'Book'}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-4">
            <Link
              to="/villas"
              className="inline-flex items-center gap-2 py-3 px-6 rounded-lg bg-white/10 hover:bg-white text-white hover:text-black text-xs uppercase tracking-widest font-bold transition-all shadow-md group"
            >
              <span>{lang === 'es' ? 'Ver el Catálogo Completo de Doce Villas' : 'View Full Catalog of Twelve Villas'}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. PACKAGES & EXPERIENCES TEASER */}
      <section className="py-20 px-6 sm:px-10 bg-[#0A0B0D] text-[#F5F2EB] border-t border-white/5">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#D8CFBC] font-medium block mb-2 font-mono">
                03 / {lang === 'es' ? 'Estadías Completas' : 'Curated Packages'}
              </span>
              <h2 className="font-editorial text-3xl sm:text-5xl font-light tracking-tight text-[#F5F2EB]">
                {lang === 'es' ? 'Paquetes de Autor con Beneficios' : 'Signature Author Packages'}
              </h2>
            </div>
            <div className="flex flex-col items-start md:items-end gap-3">
              <p className="max-w-md text-xs sm:text-[13px] text-[#EAE5D9]/70 font-light leading-relaxed">
                {lang === 'es'
                  ? 'Paquetes integrales que combinan villa privada, alta gastronomía marina, bienestar termal y expediciones con hasta 32% de ahorro.'
                  : 'Comprehensive retreats uniting luxury villa, coastal embers dining, thermal bathhouse, and private yacht charters.'}
              </p>
              <Link
                to="/paquetes"
                className="inline-flex items-center gap-1.5 text-xs text-[#D8CFBC] hover:text-white font-medium group transition-colors"
              >
                <span>{lang === 'es' ? 'Explorar todos los paquetes' : 'Explore all author packages'}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Package 1 */}
            <div className="bg-[#121316] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=85"
                  alt="Escape Íntimo Dunas & Mar"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-widest text-white bg-black/60 backdrop-blur-md px-2.5 py-1 rounded">
                  3 Días / 2 Noches · -30% DTO
                </div>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="font-editorial text-2xl font-light text-white">
                  {lang === 'es' ? 'Escape Íntimo Dunas & Mar' : 'Intimate Dunes & Ocean Escape'}
                </h3>
                <p className="text-xs text-white/60 leading-relaxed font-light">
                  {lang === 'es'
                    ? 'Villa con piscina temperada, cena degustación maridada a las brasas y cata de destilados de autor al atardecer en las dunas.'
                    : 'Private heated plunge villa, wood-fired tasting dinner with wine pairing, and sunset dune pisco flight.'}
                </p>
                <div className="space-y-2 py-2 border-t border-white/10 text-xs text-white/80">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>{lang === 'es' ? 'Desayuno orgánico servido en su terraza privada' : 'Artisanal organic breakfast on private deck'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>{lang === 'es' ? 'Cena maridaje a las brasas para dos comensales' : 'Embers tasting dinner for two included'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>{lang === 'es' ? 'Late check-out garantizado hasta las 4:00 PM' : 'Guaranteed late check-out 4:00 PM'}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <div>
                    <span className="text-[10px] text-white/40 line-through block">
                      {currency === 'PEN' ? 'S/ 7,088' : '$1,890 USD'}
                    </span>
                    <span className="text-lg font-bold font-mono text-white">
                      {currency === 'PEN' ? 'S/ 4,950' : '$1,320 USD'}
                    </span>
                  </div>
                  <Link
                    to="/paquetes"
                    className="py-2 px-4 rounded-lg bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-[#D8CFBC] transition-colors"
                  >
                    {lang === 'es' ? 'Ver Detalles' : 'View Details'}
                  </Link>
                </div>
              </div>
            </div>

            {/* Package 2 */}
            <div className="bg-[#121316] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85"
                  alt="Retiro Holístico Bienestar & Silencio"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-widest text-white bg-black/60 backdrop-blur-md px-2.5 py-1 rounded">
                  4 Días / 3 Noches · -30% DTO
                </div>
              </div>
              <div className="p-6 space-y-4">
                <h3 className="font-editorial text-2xl font-light text-white">
                  {lang === 'es' ? 'Retiro Holístico Bienestar & Silencio' : 'Holistic Silence & Bathhouse Sanctuary'}
                </h3>
                <p className="text-xs text-white/60 leading-relaxed font-light">
                  {lang === 'es'
                    ? 'Inmersión termal completa, masajes con piedras calientes volcánicas, sesión de sound healing 432Hz y menú botánico.'
                    : 'Full thermal circuit, volcanic hot stone therapy, 432Hz sound immersion, and organic garden infusions.'}
                </p>
                <div className="space-y-2 py-2 border-t border-white/10 text-xs text-white/80">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>{lang === 'es' ? 'Circuito hidrotermal diario ilimitado (38°C y 14°C)' : 'Unlimited daily thermal bathhouse access'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>{lang === 'es' ? 'Ritual corporal de piedras calientes de 90 min' : '90-min hot stone ritual per guest'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>{lang === 'es' ? 'Sesión de yoga y meditación al amanecer' : 'Sunrise yoga & breathwork overlooking the Pacific'}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <div>
                    <span className="text-[10px] text-white/40 line-through block">
                      {currency === 'PEN' ? 'S/ 9,938' : '$2,650 USD'}
                    </span>
                    <span className="text-lg font-bold font-mono text-white">
                      {currency === 'PEN' ? 'S/ 6,938' : '$1,850 USD'}
                    </span>
                  </div>
                  <Link
                    to="/paquetes"
                    className="py-2 px-4 rounded-lg bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-[#D8CFBC] transition-colors"
                  >
                    {lang === 'es' ? 'Ver Detalles' : 'View Details'}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BANK BENEFITS & 0% INSTALLMENTS TEASER */}
      <section className="py-16 px-6 sm:px-10 bg-[#121316] text-[#F5F2EB] border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D8CFBC] font-mono">
              {lang === 'es' ? 'Alianzas Financieras Oficiales' : 'Official Banking Alliances'}
            </span>
            <h2 className="font-editorial text-2xl sm:text-4xl font-light text-white">
              {lang === 'es' ? 'Hasta 12 Cuotas Sin Intereses' : 'Up to 12 Interest-Free Installments'}
            </h2>
            <p className="text-xs text-white/70 leading-relaxed font-light">
              {lang === 'es'
                ? 'Reserva con tarjetas de crédito BCP, Interbank, BBVA, Diners Club y Scotiabank con TEA/TCEA 0.00% y beneficios exclusivos.'
                : 'Book with leading Peruvian credit cards in up to 12 fixed installments with 0.00% interest and VIP privileges.'}
            </p>
            <BankBadgesRow />
          </div>

          <div className="shrink-0 flex flex-col gap-3">
            <Link
              to="/cuotas"
              className="py-3 px-6 rounded-lg bg-white text-[#121316] hover:bg-[#D8CFBC] text-xs font-bold uppercase tracking-widest transition-all shadow-md text-center"
            >
              {lang === 'es' ? 'Abrir Calculadora de Cuotas' : 'Open Installment Calculator'}
            </Link>
            <Link
              to="/club"
              className="text-xs text-[#D8CFBC] hover:text-white text-center font-medium transition-colors"
            >
              {lang === 'es' ? 'O únete al Club AURA para 15% OFF →' : 'Or join Club AURA for 15% OFF →'}
            </Link>
          </div>
        </div>
      </section>

      {/* 7. DIRECT BOOKING GUARANTEE */}
      <DirectBookingGuarantee />
    </div>
  );
};
