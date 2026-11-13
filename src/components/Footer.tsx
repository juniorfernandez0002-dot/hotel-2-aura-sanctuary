import React from 'react';
import { Link } from 'react-router-dom';
import { useAura } from '../context/AuraContext';
import { BankBadgesRow } from './OfficialBankBadges';
import {
  WhatsAppLogo,
  InstagramLogo,
  TikTokLogo,
  SpotifyLogo,
  YouTubeLogo,
} from './SocialIcons';

export const Footer: React.FC = () => {
  const { lang, setBookingOpen, buildWhatsAppUrl } = useAura();

  const handleConciergeChat = () => {
    const text =
      lang === 'es'
        ? 'Hola AURA Sanctuary Concierge, deseo información sobre disponibilidad, traslados privados y tarifas.'
        : 'Hello AURA Sanctuary Concierge, looking for information regarding private villa bookings and transfers.';
    window.open(buildWhatsAppUrl(text), '_blank');
  };

  const socialItems = [
    { name: 'Instagram', Icon: InstagramLogo, href: 'https://instagram.com' },
    { name: 'TikTok', Icon: TikTokLogo, href: 'https://tiktok.com' },
    { name: 'Spotify', Icon: SpotifyLogo, href: 'https://spotify.com' },
    { name: 'YouTube', Icon: YouTubeLogo, href: 'https://youtube.com' },
    {
      name: 'WhatsApp',
      Icon: WhatsAppLogo,
      href: buildWhatsAppUrl(
        lang === 'es'
          ? 'Hola AURA Concierge, deseo comunicarme con recepción.'
          : 'Hello AURA Concierge, inquiring about sanctuary reservations.'
      ),
    },
  ];

  return (
    <footer className="bg-[#0A0B0D] text-[#F5F2EB] border-t border-white/10 relative">
      {/* 1. TOP CALLOUT: INVITATION TO THE SANCTUARY */}
      <div className="max-w-6xl mx-auto px-6 sm:px-10 pt-16 sm:pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end justify-between pb-12 border-b border-white/10">
          <div className="lg:col-span-8 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#D8CFBC] font-mono font-semibold">
              {lang === 'es' ? 'El Regreso al Silencio · Bahía de Paracas' : 'The Return to Stillness · Paracas Bay'}
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-light tracking-tight text-[#F5F2EB] leading-[1.05]">
              {lang === 'es' ? (
                <>
                  ¿Listo para habitar <br />
                  <span className="italic font-normal font-serif text-[#D8CFBC]">el santuario?</span>
                </>
              ) : (
                <>
                  Ready to enter <br />
                  <span className="italic font-normal font-serif text-[#D8CFBC]">the sanctuary?</span>
                </>
              )}
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-white hover:bg-[#D8CFBC] text-[#121316] text-[10px] uppercase tracking-[0.2em] font-bold transition-all shadow-lg text-center cursor-pointer hover:scale-105"
            >
              {lang === 'es' ? 'Reservar Villa' : 'Reserve Villa'}
            </button>
            <button
              type="button"
              onClick={handleConciergeChat}
              className="w-full sm:w-auto px-5 py-3 rounded-full border border-white/20 hover:border-[#25D366] text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors text-center cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <WhatsAppLogo className="w-3.5 h-3.5" variant="color" />
              <span>{lang === 'es' ? 'WhatsApp Host' : 'WhatsApp Host'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. ROW: OFFICIAL SOCIAL MEDIA CHANNELS STRIP */}
      <div className="border-y border-white/10 bg-[#121316]/50">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[11px] font-mono uppercase tracking-widest text-white/70">
            {lang === 'es' ? 'Canales Oficiales del Santuario' : 'Official Sanctuary Channels'}
          </span>
          <div className="flex items-center gap-3">
            {socialItems.map(({ name, Icon, href }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                className="w-9 h-9 rounded-lg border border-white/10 bg-white/[0.02] hover:bg-white/10 hover:border-[#D8CFBC] text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 3. ROW: BRAND LOCKUP & PAYMENT / BANK ALLIANCES */}
      <div className="border-b border-white/10 bg-[#0A0B0D]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <Link to="/" className="inline-flex items-baseline gap-3">
            <span className="font-editorial text-2xl font-light tracking-[0.25em] text-white uppercase leading-none">
              AURA
            </span>
            <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-[#D8CFBC] border-l border-white/20 pl-3">
              {lang === 'es' ? 'Santuario & Villas · Paracas' : 'Sanctuary & Villas · Paracas'}
            </span>
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <span className="text-[10px] uppercase font-mono tracking-wider text-white/60 whitespace-nowrap">
              {lang === 'es' ? 'Cuotas 0% & Medios de Pago:' : '0% Installments & Cards:'}
            </span>
            <BankBadgesRow banks={['bcp', 'interbank', 'bbva', 'diners', 'scotiabank']} />
          </div>
        </div>
      </div>

      {/* 4. ENTERPRISE 5-COLUMN DIRECTORY */}
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 text-xs font-light">
        {/* Col 1: Colección de Villas */}
        <div className="space-y-3">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-[#D8CFBC] font-semibold">
            {lang === 'es' ? 'Colección Residencial' : 'Residential Villas'}
          </h3>
          <ul className="space-y-2 text-white/70">
            <li>
              <Link to="/villas" className="hover:text-white transition-colors">
                {lang === 'es' ? 'Villas Frente al Océano' : 'Oceanfront Villas'}
              </Link>
            </li>
            <li>
              <Link to="/villas" className="hover:text-white transition-colors">
                {lang === 'es' ? 'Villas Dunas & Desierto' : 'Desert & Dune Villas'}
              </Link>
            </li>
            <li>
              <Link to="/villas" className="hover:text-white transition-colors">
                {lang === 'es' ? 'Grand Estates & Penthouse' : 'Grand Estates & Penthouse'}
              </Link>
            </li>
            <li>
              <Link to="/villas" className="hover:text-white transition-colors">
                {lang === 'es' ? 'Matriz Comparativa de Planos' : 'Sanctuary Floorplans'}
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 2: Experiencias & Santuario */}
        <div className="space-y-3">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-[#D8CFBC] font-semibold">
            {lang === 'es' ? 'El Santuario' : 'The Sanctuary'}
          </h3>
          <ul className="space-y-2 text-white/70">
            <li>
              <Link to="/santuario" className="hover:text-white transition-colors">
                {lang === 'es' ? 'Restaurante Fuego & Origen' : 'Fuego & Origen Restaurant'}
              </Link>
            </li>
            <li>
              <Link to="/santuario" className="hover:text-white transition-colors">
                {lang === 'es' ? 'El Baño Termal (38°C & 432Hz)' : 'Thermal Bathhouse (38°C)'}
              </Link>
            </li>
            <li>
              <Link to="/santuario" className="hover:text-white transition-colors">
                {lang === 'es' ? 'Yate Privado a Islas Ballestas' : 'Ballestas Islands Yacht'}
              </Link>
            </li>
            <li>
              <Link to="/paquetes" className="hover:text-white transition-colors">
                {lang === 'es' ? 'Paquetes de Autor (-30%)' : 'Signature Author Packages'}
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Club & Alianzas */}
        <div className="space-y-3">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-[#D8CFBC] font-semibold">
            {lang === 'es' ? 'Club & Beneficios' : 'Club & Perks'}
          </h3>
          <ul className="space-y-2 text-white/70">
            <li>
              <Link to="/club" className="hover:text-white transition-colors">
                {lang === 'es' ? 'AURA Privilege Club (-15%)' : 'AURA Privilege Club (-15%)'}
              </Link>
            </li>
            <li>
              <Link to="/cuotas" className="hover:text-white transition-colors">
                {lang === 'es' ? 'Simulador de Cuotas Sin Intereses' : '0% Installment Simulator'}
              </Link>
            </li>
            <li>
              <Link to="/cuotas" className="hover:text-white transition-colors">
                {lang === 'es' ? 'Alianzas BCP, Interbank, BBVA' : 'Official Banking Partners'}
              </Link>
            </li>
            <li>
              <Link to="/b2b" className="hover:text-white transition-colors">
                {lang === 'es' ? 'Retiros B2B & Bodas de Destino' : 'B2B Retreats & Weddings'}
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Concierge & Despacho */}
        <div className="space-y-3">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-[#D8CFBC] font-semibold">
            {lang === 'es' ? 'Atención al Huésped' : 'Guest Care Desk'}
          </h3>
          <div className="space-y-2 text-white/70 font-mono text-[11px]">
            <p>
              <span className="text-white/40 block text-[9px] uppercase tracking-wider">{lang === 'es' ? 'Host Residencial 24/7' : '24/7 Residential Butler'}</span>
              <strong className="text-white font-bold block">+51 986 849 173</strong>
            </p>
            <p>
              <span className="text-white/40 block text-[9px] uppercase tracking-wider">{lang === 'es' ? 'Central Telefónica' : 'Direct Booking Desk'}</span>
              <strong className="text-white font-bold block">+51 1 445 8920</strong>
            </p>
            <p>
              <span className="text-white/40 block text-[9px] uppercase tracking-wider">{lang === 'es' ? 'Correo Electrónico' : 'Email Address'}</span>
              <span className="text-white block font-sans">host@aurasanctuary.pe</span>
            </p>
          </div>
        </div>

        {/* Col 5: Legal & Libro de Reclamaciones */}
        <div className="space-y-3">
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-[#D8CFBC] font-semibold">
            {lang === 'es' ? 'Corporativo & Legal' : 'Corporate & Legal'}
          </h3>
          <p className="text-[11px] text-white/60 leading-relaxed font-mono">
            RUC: 20608941258 <br />
            AURA PARACAS S.A.C. <br />
            Bahía de Paracas &middot; Ica, Perú
          </p>
          <div className="pt-1">
            <Link
              to="/cuotas"
              className="inline-block bg-white rounded-md p-1.5 shadow-sm hover:opacity-95 transition-opacity"
              title="Libro de Reclamaciones"
            >
              <img
                src="/images/brands/libro-reclamaciones.webp"
                alt="Libro de Reclamaciones Conforme a Ley"
                className="h-10 w-auto object-contain"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* 5. ROW: BOTTOM LEGAL & AUTHOR SIGNATURE STRIP (With ample right padding for WhatsApp FAB) */}
      <div className="border-t border-white/10 bg-[#07080A]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-6 pr-24 sm:pr-28 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-widest text-white/50 font-mono">
          <div>
            &copy; {new Date().getFullYear()} AURA SANCTUARY & PRIVATE VILLAS PERÚ &middot; {lang === 'es' ? 'TODOS LOS DERECHOS RESERVADOS' : 'ALL RIGHTS RESERVED'}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-center">
            <span className="hover:text-white cursor-pointer transition-colors">
              {lang === 'es' ? 'POLÍTICA DE PRIVACIDAD' : 'PRIVACY POLICY'}
            </span>
            <span>&middot;</span>
            <span className="hover:text-white cursor-pointer transition-colors">
              {lang === 'es' ? 'TÉRMINOS Y CONDICIONES' : 'TERMS & CONDITIONS'}
            </span>
            <span>&middot;</span>
            <span className="text-white/40 text-[9.5px] font-sans font-normal tracking-tight">
              {lang === 'es' ? 'Diseñado & Desarrollado por' : 'Designed & Developed by'}{' '}
              <a
                href="https://www.myfriendinc.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white/80 hover:underline transition-colors font-medium"
              >
                My Friend Inc.
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
