import React, { useState } from 'react';
import { Copy, Check, Wine, Clock, Car, Droplets, ArrowRight } from 'lucide-react';
import { useAura } from '../context/AuraContext';

export const ClubPage: React.FC = () => {
  const { lang, setBookingOpen, setAppliedPromoCode, setIsClubMember, showToast } = useAura();

  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dates: '',
  });
  const [isRegistered, setIsRegistered] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText('AURA15');
    setCopied(true);
    setAppliedPromoCode('AURA15');
    showToast(
      lang === 'es'
        ? '¡Código AURA15 copiado! Se aplicó 15% de descuento a tu reserva.'
        : 'Code AURA15 copied! 15% discount applied to your reservation.'
    );
    setTimeout(() => setCopied(false), 3000);
  };

  const handleApplyToBooking = () => {
    setAppliedPromoCode('AURA15');
    setBookingOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.name) return;
    setIsClubMember(true);
    setIsRegistered(true);
    setAppliedPromoCode('AURA15');
    showToast(
      lang === 'es'
        ? '¡Bienvenido a AURA Privilege Club! Membresía activada.'
        : 'Welcome to AURA Privilege Club! Membership activated.'
    );
  };

  const perks = [
    {
      icon: <Wine className="w-5 h-5 text-[#D8CFBC]" />,
      titleEs: 'Botella de Pisco Mosto Verde Gran Reserva',
      titleEn: 'Complimentary Pisco Mosto Verde Gran Reserva',
      descEs: 'Destilado de autor de cortesía esperando en su cava privada de la villa al llegar.',
      descEn: 'Artisanal single-estate pisco awaiting in your private villa wine cellar upon arrival.',
    },
    {
      icon: <Clock className="w-5 h-5 text-[#D8CFBC]" />,
      titleEs: 'Early Check-in & Late Check-out Garantizado',
      titleEn: 'Guaranteed Flexible Check-in & Departure',
      descEs: 'Ingreso desde las 11:00 AM y salida extendida hasta las 4:00 PM sin cargos adicionales.',
      descEn: 'Early arrival from 11:00 AM and extended departure until 4:00 PM with zero extra fee.',
    },
    {
      icon: <Car className="w-5 h-5 text-[#D8CFBC]" />,
      titleEs: 'Traslado Privado desde Pisco',
      titleEn: 'Complimentary Pisco Airport Transfer',
      descEs: 'Vehículo privado climatizado ida y vuelta desde el Aeropuerto de Pisco a su villa.',
      descEn: 'Private climate-controlled SUV transfer roundtrip from Pisco airport to your villa.',
    },
    {
      icon: <Droplets className="w-5 h-5 text-[#D8CFBC]" />,
      titleEs: 'Acceso Preferencial al Baño Termal',
      titleEn: 'Unlimited Hydrothermal Circuit',
      descEs: 'Pozas termales a 38°C, sauna seco de cedro y sesiones de sonido sanador 432Hz.',
      descEn: '38°C thermal mineral pools, cedar dry sauna, and restorative 432Hz acoustic sessions.',
    },
  ];

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#0A0B0D] text-[#F5F2EB] min-h-screen">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-16">
        {/* HEADER */}
        <div className="space-y-4 max-w-3xl">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#D8CFBC] font-mono">
            {lang === 'es' ? 'Comunidad de Viajeros Exclusiva' : 'Exclusive Guest Society'}
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-light tracking-tight text-white leading-[1.05]">
            {lang === 'es' ? 'AURA Privilege Club' : 'AURA Privilege Club'}
          </h1>
          <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
            {lang === 'es'
              ? 'Concebido para huéspedes que valoran la privacidad, el diseño contemporáneo y el ritmo pausado. Membresía directa con acceso instantáneo a tarifas confidenciales y atenciones de cortesía.'
              : 'Conceived for discerning travelers who revere architecture, stillness, and quiet luxury. Unlock instant preferential rates and bespoke in-villa hospitality.'}
          </p>
        </div>

        {/* 1. VIP INSTANT COUPON HERO CARD */}
        <div className="bg-[#121316] border border-white/15 rounded-2xl p-6 sm:p-10 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <span className="text-[10px] uppercase tracking-widest text-[#25D366] font-mono font-bold">
              {lang === 'es' ? 'Beneficio de Bienvenida Inmediato' : 'Instant Welcome Privilege'}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-light text-white leading-tight">
              {lang === 'es' ? '15% de Descuento en Todas las Villas' : '15% Direct Discount on All Villas'}
            </h2>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
              {lang === 'es'
                ? 'Copia el cupón oficial para aplicarlo automáticamente al reservar en línea o mencionarlo a tu concierge privado de WhatsApp.'
                : 'Copy the official code to automatically apply it when booking online or cite it to your private WhatsApp butler.'}
            </p>
          </div>

          <div className="md:col-span-5 bg-[#0A0B0D] border border-white/10 rounded-xl p-5 space-y-4 text-center">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-mono block">
              {lang === 'es' ? 'Código Promocional Club' : 'Official Club Promo Code'}
            </span>

            <div className="flex items-center justify-center gap-3 bg-white/[0.04] border border-white/20 rounded-lg p-3">
              <span className="font-mono text-2xl font-black tracking-widest text-[#25D366]">
                AURA15
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="p-2 rounded hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
                title="Copiar código"
              >
                {copied ? <Check className="w-5 h-5 text-[#25D366]" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>

            <button
              type="button"
              onClick={handleApplyToBooking}
              className="w-full py-2.5 px-4 rounded-lg bg-white text-black hover:bg-[#D8CFBC] text-xs font-bold uppercase tracking-widest transition-all cursor-pointer shadow-md flex items-center justify-center gap-1.5"
            >
              <span>{lang === 'es' ? 'Aplicar a mi Reserva' : 'Apply to Reservation'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 2. CLUB PERKS GRID */}
        <div className="space-y-6">
          <div className="space-y-1">
            <h3 className="font-editorial text-2xl font-light text-white">
              {lang === 'es' ? 'Atenciones Exclusivas de Membresía' : 'Exclusive Membership Privileges'}
            </h3>
            <p className="text-xs text-white/60">
              {lang === 'es' ? 'Incluidas en cada una de sus estadías en AURA.' : 'Honored on every stay throughout the sanctuary.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {perks.map((perk, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-[#121316] border border-white/10 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="p-2.5 rounded-lg bg-white/5 w-fit">{perk.icon}</div>
                  <h4 className="text-sm font-semibold text-white">
                    {lang === 'es' ? perk.titleEs : perk.titleEn}
                  </h4>
                  <p className="text-xs text-white/60 leading-relaxed font-light">
                    {lang === 'es' ? perk.descEs : perk.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. CLUB TIERS TABLE */}
        <div className="space-y-6">
          <div className="space-y-1">
            <h3 className="font-editorial text-2xl font-light text-white">
              {lang === 'es' ? 'Niveles de Membresía' : 'Membership Tiers'}
            </h3>
            <p className="text-xs text-white/60">
              {lang === 'es' ? 'Progresión automática basada en noches de estadía anuales.' : 'Automatic tier status based on annual sanctuary nights.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Silver */}
            <div className="p-6 rounded-xl bg-[#121316] border border-white/10 space-y-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/50 block">Nivel 01</span>
                <h4 className="text-lg font-editorial text-white">Silver Member</h4>
                <span className="text-[11px] text-[#D8CFBC] font-mono block mt-0.5">Ingreso inmediato gratuito</span>
              </div>
              <ul className="space-y-2 text-xs text-white/70">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>15% descuento directo (código AURA15)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Botella de bienvenida en villa</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Acceso a circuito hidrotermal</span>
                </li>
              </ul>
            </div>

            {/* Gold */}
            <div className="p-6 rounded-xl bg-[#121316] border border-white/25 space-y-4 relative">
              <div className="absolute top-4 right-4 text-[9px] font-mono uppercase tracking-widest text-black bg-[#D8CFBC] font-bold px-2 py-0.5 rounded">
                Popular
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D8CFBC] block">Nivel 02</span>
                <h4 className="text-lg font-editorial text-white">Gold Sanctuary</h4>
                <span className="text-[11px] text-white/50 font-mono block mt-0.5">A partir de 3 estadías al año</span>
              </div>
              <ul className="space-y-2 text-xs text-white/70">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Todo lo de Silver +</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Upgrade de villa sujeto a disponibilidad</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Traslado privado desde Pisco sin costo</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Cata privada de vinos en cava con sommelier</span>
                </li>
              </ul>
            </div>

            {/* Black */}
            <div className="p-6 rounded-xl bg-[#121316] border border-white/10 space-y-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/50 block">Nivel 03</span>
                <h4 className="text-lg font-editorial text-white">Black Reserve</h4>
                <span className="text-[11px] text-white/50 font-mono block mt-0.5">Por invitación o 10+ noches</span>
              </div>
              <ul className="space-y-2 text-xs text-white/70">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Todo lo de Gold +</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Mayordomo privado dedicado 24/7</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Uso exclusivo del rooftop astronómico</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Traslado en helicóptero desde Lima (opcional)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 4. INSTANT REGISTRATION FORM */}
        <div className="bg-[#121316] border border-white/15 rounded-2xl p-6 sm:p-10 space-y-6">
          <div className="space-y-1">
            <h3 className="font-editorial text-2xl font-light text-white">
              {lang === 'es' ? 'Alta de Membresía Digital Inmediata' : 'Instant Digital Membership Sign-up'}
            </h3>
            <p className="text-xs text-white/60">
              {lang === 'es'
                ? 'Sin costo de suscripción. Recibe tu carnet digital y el beneficio activo al instante.'
                : 'Complimentary sign-up. Receive your digital member card and active benefit instantly.'}
            </p>
          </div>

          {isRegistered ? (
            <div className="p-6 rounded-xl bg-white/[0.04] border border-[#25D366]/40 text-center space-y-3">
              <Check className="w-8 h-8 text-[#25D366] mx-auto" />
              <h4 className="text-base font-semibold text-white">
                {lang === 'es' ? '¡Membresía Activada con Éxito!' : 'Membership Successfully Activated!'}
              </h4>
              <p className="text-xs text-white/70 max-w-md mx-auto">
                {lang === 'es'
                  ? `Tu ID de Miembro es AURA-MEMBER-7842. Se ha aplicado el 15% de descuento a tu sesión activa.`
                  : `Your Member ID is AURA-MEMBER-7842. 15% discount has been applied to your current session.`}
              </p>
              <button
                type="button"
                onClick={handleApplyToBooking}
                className="py-2.5 px-6 rounded-lg bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-[#D8CFBC] transition-colors cursor-pointer"
              >
                {lang === 'es' ? 'Ir al Motor de Reservas' : 'Go to Booking Engine'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-white/50 font-mono block">
                  {lang === 'es' ? 'Nombre Completo' : 'Full Name'}
                </label>
                <input
                  type="text"
                  required
                  placeholder="Carlos Mendoza"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#0A0B0D] border border-white/10 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#D8CFBC]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-white/50 font-mono block">
                  {lang === 'es' ? 'Correo Electrónico' : 'Email Address'}
                </label>
                <input
                  type="email"
                  required
                  placeholder="carlos@ejemplo.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#0A0B0D] border border-white/10 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#D8CFBC]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-wider text-white/50 font-mono block">
                  {lang === 'es' ? 'Teléfono / WhatsApp' : 'Phone / WhatsApp'}
                </label>
                <input
                  type="tel"
                  placeholder="+51 987 654 321"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#0A0B0D] border border-white/10 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#D8CFBC]"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-lg bg-white text-black hover:bg-[#D8CFBC] text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md"
                >
                  {lang === 'es' ? 'Activar Membresía' : 'Activate Membership'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
