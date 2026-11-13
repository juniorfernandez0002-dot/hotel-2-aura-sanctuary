import React, { useState } from 'react';
import { Copy, Check, Crown, Gift, Coffee, Clock, Sparkles } from 'lucide-react';
import { useAura } from '../context/AuraContext';

export const AuraClubSection: React.FC = () => {
  const { lang, showToast, setBookingOpen, setAppliedPromoCode } = useAura();
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText('AURA15');
    setAppliedPromoCode('AURA15');
    setCopied(true);
    showToast(
      lang === 'es'
        ? '¡Código AURA15 copiado! Se aplicará automáticamente -15% de descuento.'
        : 'Code AURA15 copied! -15% discount will be applied automatically.'
    );
    setTimeout(() => setCopied(false), 3000);
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setJoined(true);
    showToast(
      lang === 'es'
        ? '¡Bienvenido a AURA Club! Membresía activada con -15% de descuento.'
        : 'Welcome to AURA Club! Membership activated with -15% off.'
    );
  };

  const perks = [
    {
      icon: <Gift className="w-4 h-4 text-[#B87333]" />,
      titleEs: '-15% de Descuento Directo',
      titleEn: '-15% Direct Discount',
      descEs: 'Aplicable en todas nuestras villas con el código exclusivo AURA15.',
      descEn: 'Applicable across all private villas using exclusive code AURA15.',
    },
    {
      icon: <Coffee className="w-4 h-4 text-[#B87333]" />,
      titleEs: 'Desayuno Artesanal en Villa',
      titleEn: 'In-Villa Artisanal Breakfast',
      descEs: 'Servido cada mañana en la terraza privada de tu villa sin costo adicional.',
      descEn: 'Served daily on your private pool terrace at no additional charge.',
    },
    {
      icon: <Clock className="w-4 h-4 text-[#B87333]" />,
      titleEs: 'Early Check-in & Late Departure',
      titleEn: 'Early Check-in & Late Departure',
      descEs: 'Ingreso prioritario desde las 12:00 PM y salida extendida hasta las 4:00 PM.',
      descEn: 'Priority arrival from 12:00 PM and extended departure until 4:00 PM.',
    },
    {
      icon: <Sparkles className="w-4 h-4 text-[#B87333]" />,
      titleEs: 'Vino de Reserva & 20% Spa',
      titleEn: 'Reserve Wine & 20% Off Spa',
      descEs: 'Botella de bienvenida de nuestra cava y 20% en circuitos hidrotermales.',
      descEn: 'Welcome cellar bottle upon arrival and 20% off all bathhouse rituals.',
    },
  ];

  return (
    <section id="club" className="py-16 sm:py-20 px-6 sm:px-10 bg-[#0A0B0D] text-[#F5F2EB] relative overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-[#16171B] via-[#0E0F12] to-[#0A0B0D] p-6 sm:p-8 lg:p-10 relative overflow-hidden shadow-xl">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#B87333]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* LEFT: CLUB PROMISE & PROMO CODE */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Crown className="w-4 h-4 text-[#D8CFBC]" />
                  <span className="text-[9px] uppercase tracking-[0.25em] text-[#D8CFBC] font-mono font-bold">
                    {lang === 'es' ? 'PROGRAMA DE PRIVILEGIOS & LEALTAD' : 'PRIVILEGE & LOYALTY PROGRAM'}
                  </span>
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-light text-white tracking-tight leading-none">
                  AURA <span className="italic font-serif text-[#D8CFBC]">Privilege Club</span>
                </h2>
                <p className="text-xs text-[#EAE5D9]/75 font-light leading-relaxed max-w-lg">
                  {lang === 'es'
                    ? 'Únete a nuestro club de cortesía y accede a tarifas confidenciales, atenciones de bienvenida y 15% de ahorro garantizado con cupón.'
                    : 'Join our complimentary club for immediate access to confidential rates, welcome amenities, and 15% guaranteed savings.'}
                </p>
              </div>

              {/* REFINED COUPON BOX */}
              <div className="bg-[#121316] border border-white/20 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#D8CFBC] font-semibold block mb-0.5">
                    {lang === 'es' ? 'CUPÓN PROMOCIONAL EXCLUSIVO' : 'EXCLUSIVE PROMO CODE'}
                  </span>
                  <div className="font-mono text-2xl sm:text-3xl font-black text-white tracking-wider flex items-center gap-2.5">
                    <span>AURA15</span>
                    <span className="text-[10px] font-sans font-bold text-[#25D366] bg-[#25D366]/15 px-2 py-0.5 border border-[#25D366]/30">
                      -15% DTO
                    </span>
                  </div>
                  <span className="text-[10px] text-[#EAE5D9]/60 block mt-0.5">
                    {lang === 'es' ? 'Válido para reservas en todas las villas' : 'Valid for reservations on all villas'}
                  </span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="flex-1 sm:flex-initial px-4 py-2.5 rounded-lg border border-white/25 hover:border-white text-[10px] font-bold uppercase tracking-wider text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:bg-white/5"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#25D366]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? (lang === 'es' ? 'Copiado' : 'Copied') : (lang === 'es' ? 'Copiar Código' : 'Copy Code')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setAppliedPromoCode('AURA15');
                      setBookingOpen(true);
                    }}
                    className="flex-1 sm:flex-initial px-5 py-2.5 rounded-lg bg-white hover:bg-[#D8CFBC] text-[#121316] text-[10px] font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer hover:scale-[1.02] whitespace-nowrap"
                  >
                    {lang === 'es' ? 'Reservar -15%' : 'Book -15%'}
                  </button>
                </div>
              </div>

              {/* EMAIL SIGN UP */}
              {!joined ? (
                <form onSubmit={handleJoin} className="flex flex-col sm:flex-row gap-2 pt-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={lang === 'es' ? 'Ingresa tu correo para recibir beneficios' : 'Enter your email to receive perks'}
                    required
                    className="flex-1 bg-[#121316] border border-white/20 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-white"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-[#B87333] hover:bg-[#a0632b] text-white text-[10px] uppercase tracking-widest font-bold transition-all cursor-pointer whitespace-nowrap shadow-sm"
                  >
                    {lang === 'es' ? 'Unirme al Club' : 'Join Club'}
                  </button>
                </form>
              ) : (
                <div className="p-3 rounded-lg bg-[#25D366]/10 border border-[#25D366]/30 flex items-center gap-2.5 text-xs text-[#25D366] font-medium">
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {lang === 'es'
                      ? '¡Suscripción confirmada! Te hemos enviado tu tarjeta digital de socio.'
                      : 'Subscription confirmed! We have emailed you your digital member card.'}
                  </span>
                </div>
              )}
            </div>

            {/* RIGHT: 4 COMPACT PILLARS */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {perks.map((p, i) => (
                <div
                  key={i}
                  className="bg-white/[0.03] border border-white/10 rounded-xl p-3.5 space-y-1.5 hover:bg-white/[0.05] transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                    {p.icon}
                  </div>
                  <h4 className="font-bold text-xs text-white pt-0.5">
                    {lang === 'es' ? p.titleEs : p.titleEn}
                  </h4>
                  <p className="text-[11px] text-[#EAE5D9]/70 leading-snug font-light">
                    {lang === 'es' ? p.descEs : p.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
