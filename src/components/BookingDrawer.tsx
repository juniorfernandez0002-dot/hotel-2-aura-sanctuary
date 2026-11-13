import React, { useState } from 'react';
import { X, Calendar, Users, ShieldCheck, ArrowRight, CheckCircle2, Tag } from 'lucide-react';
import { useAura } from '../context/AuraContext';
import { VILLAS } from '../data/villasData';
import { BankBadgesRow } from './OfficialBankBadges';

export const BookingDrawer: React.FC = () => {
  const {
    bookingOpen,
    setBookingOpen,
    targetVillaId,
    setTargetVillaId,
    lang,
    currency,
    exchangeRate,
    appliedPromoCode,
    buildWhatsAppUrl,
  } = useAura();

  const [checkIn, setCheckIn] = useState('2026-11-20');
  const [checkOut, setCheckOut] = useState('2026-11-23');
  const [guests, setGuests] = useState('2');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [promoInput, setPromoInput] = useState(appliedPromoCode || 'AURA15');
  const [confirmed, setConfirmed] = useState(false);

  if (!bookingOpen) return null;

  const currentVilla = VILLAS.find((v) => v.id === targetVillaId) || VILLAS[0];

  // Calculate nights
  const d1 = new Date(checkIn);
  const d2 = new Date(checkOut);
  const diffTime = Math.max(0, d2.getTime() - d1.getTime());
  const nights = Math.max(1, Math.round(diffTime / (1000 * 60 * 60 * 24)));

  const isPromoApplied = promoInput.trim().toUpperCase() === 'AURA15';
  const discountMultiplier = isPromoApplied ? 0.85 : 1.0;

  const subtotalUsd = nights * currentVilla.nightlyRateUsd;
  const totalUsd = Math.round(subtotalUsd * discountMultiplier);
  const savingsUsd = subtotalUsd - totalUsd;

  const displayTotal =
    currency === 'PEN'
      ? `S/ ${(Math.round(totalUsd * exchangeRate)).toLocaleString('es-PE')}`
      : `$${totalUsd.toLocaleString('en-US')} USD`;

  const monthlyCuota =
    currency === 'PEN'
      ? `S/ ${(Math.round(totalUsd * exchangeRate) / 12).toFixed(2)}`
      : `$${(totalUsd / 12).toFixed(2)}`;

  const handleConfirmReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim()) return;

    // Send pre-filled message to WhatsApp Concierge
    const message =
      lang === 'es'
        ? `*SOLICITUD DE RESERVA - AURA SANCTUARY*\n\n` +
          `• Villa: ${currentVilla.name.es}\n` +
          `• Fechas: ${checkIn} al ${checkOut} (${nights} noches)\n` +
          `• Huéspedes: ${guests}\n` +
          `• Titular: ${guestName} (${guestEmail})\n` +
          (isPromoApplied ? `• Cupón AURA Club: AURA15 (-15% aplicado)\n` : '') +
          `• Total estimado: ${displayTotal} (o 12 cuotas sin intereses de ${monthlyCuota}/mes)\n` +
          (notes ? `• Petición especial: ${notes}\n` : '') +
          `\nPor favor confirmar disponibilidad y método de pago privado.`
        : `*RESERVATION INQUIRY - AURA SANCTUARY*\n\n` +
          `• Villa: ${currentVilla.name.en}\n` +
          `• Dates: ${checkIn} to ${checkOut} (${nights} nights)\n` +
          `• Guests: ${guests}\n` +
          `• Guest Name: ${guestName} (${guestEmail})\n` +
          (isPromoApplied ? `• Club Coupon: AURA15 (-15% applied)\n` : '') +
          `• Estimated Total: ${displayTotal} (or 12 interest-free installments of ${monthlyCuota}/mo)\n` +
          (notes ? `• Special request: ${notes}\n` : '') +
          `\nPlease confirm availability and payment details.`;

    window.open(buildWhatsAppUrl(message), '_blank');
    setConfirmed(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-md flex justify-end animate-in fade-in duration-300"
      onClick={() => setBookingOpen(false)}
    >
      <aside
        className="w-full max-w-md bg-[#121316] text-[#F5F2EB] h-full shadow-2xl flex flex-col justify-between p-5 sm:p-7 overflow-y-auto no-scrollbar border-l border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* HEADER */}
          <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#D8CFBC] font-semibold block mb-1">
                {lang === 'es' ? 'Reserva Directa Oficial' : 'Official Direct Reservation'}
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl font-light text-[#F5F2EB]">
                {lang === 'es' ? 'Consultar Estancia' : 'Plan Your Stay'}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setBookingOpen(false)}
              aria-label="Cerrar panel"
              className="p-2 rounded-full border border-white/20 hover:border-white text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {confirmed ? (
            <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/15 text-center space-y-4 my-8 animate-in zoom-in-95 duration-300">
              <CheckCircle2 className="w-12 h-12 text-[#25D366] mx-auto" />
              <h4 className="font-editorial text-2xl font-light text-[#F5F2EB]">
                {lang === 'es' ? 'Solicitud Enviada al Concierge' : 'Inquiry Delivered to Host'}
              </h4>
              <p className="text-xs text-[#EAE5D9]/75 font-light leading-relaxed">
                {lang === 'es'
                  ? `Hemos preparado tu solicitud para "${currentVilla.name.es}" del ${checkIn} al ${checkOut}. Tu concierge te responderá vía WhatsApp en breves momentos.`
                  : `Your request for "${currentVilla.name.en}" from ${checkIn} to ${checkOut} has been initiated. Your private host will confirm availability via WhatsApp shortly.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setConfirmed(false);
                  setBookingOpen(false);
                }}
                className="mt-4 px-6 py-3 rounded-full bg-[#F5F2EB] text-[#121316] text-[10px] uppercase tracking-widest font-bold cursor-pointer"
              >
                {lang === 'es' ? 'Cerrar' : 'Close'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleConfirmReservation} className="space-y-5">
              {/* VILLA SELECTOR */}
              <div className="space-y-1.5">
                <label htmlFor="villa-select" className="block text-[10px] uppercase tracking-widest text-[#D8CFBC]/80 font-semibold">
                  {lang === 'es' ? 'Seleccionar Villa o Residencia' : 'Choose Villa or Residence'}
                </label>
                <select
                  id="villa-select"
                  value={targetVillaId}
                  onChange={(e) => setTargetVillaId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-[#F5F2EB] text-xs font-medium focus:outline-none focus:border-[#D8CFBC] cursor-pointer"
                >
                  {VILLAS.map((v) => (
                    <option key={v.id} value={v.id} className="bg-[#121316] text-[#F5F2EB]">
                      {v.name[lang]} &middot; ${v.nightlyRateUsd} USD/noche
                    </option>
                  ))}
                </select>
              </div>

              {/* DATES */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="modal-in" className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-[#D8CFBC]/70 font-semibold">
                    <Calendar className="w-3 h-3" />
                    <span>{lang === 'es' ? 'Llegada' : 'Check-in'}</span>
                  </label>
                  <input
                    id="modal-in"
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    onClick={(e) => {
                      try { e.currentTarget.showPicker(); } catch {}
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-[#F5F2EB] focus:outline-none focus:border-[#D8CFBC] cursor-pointer [color-scheme:dark] [&::-webkit-calendar-picker-indicator]:hidden"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="modal-out" className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-[#D8CFBC]/70 font-semibold cursor-pointer">
                    <Calendar className="w-3 h-3" />
                    <span>{lang === 'es' ? 'Salida' : 'Check-out'}</span>
                  </label>
                  <input
                    id="modal-out"
                    type="date"
                    required
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    onClick={(e) => {
                      try { e.currentTarget.showPicker(); } catch {}
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-[#F5F2EB] focus:outline-none focus:border-[#D8CFBC] cursor-pointer [color-scheme:dark] [&::-webkit-calendar-picker-indicator]:hidden"
                  />
                </div>
              </div>

              {/* GUESTS */}
              <div className="space-y-1.5">
                <label htmlFor="modal-guests" className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-[#D8CFBC]/70 font-semibold">
                  <Users className="w-3 h-3" />
                  <span>{lang === 'es' ? 'Número de Huéspedes' : 'Guests Count'}</span>
                </label>
                <select
                  id="modal-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-[#F5F2EB] focus:outline-none focus:border-[#D8CFBC] cursor-pointer"
                >
                  <option value="1" className="bg-[#121316]">1 {lang === 'es' ? 'Huésped' : 'Guest'}</option>
                  <option value="2" className="bg-[#121316]">2 {lang === 'es' ? 'Huéspedes' : 'Guests'}</option>
                  <option value="3" className="bg-[#121316]">3 {lang === 'es' ? 'Huéspedes' : 'Guests'}</option>
                  <option value="4" className="bg-[#121316]">4 {lang === 'es' ? 'Huéspedes' : 'Guests'}</option>
                  <option value="6" className="bg-[#121316]">6 {lang === 'es' ? 'Huéspedes' : 'Guests'}</option>
                </select>
              </div>

              {/* PROMO CODE FIELD */}
              <div className="space-y-1.5">
                <label htmlFor="modal-promo" className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-[#D8CFBC]/70 font-semibold">
                  <Tag className="w-3 h-3" />
                  <span>{lang === 'es' ? 'Código Promocional o Club' : 'Promo or Club Code'}</span>
                </label>
                <div className="flex gap-2">
                  <input
                    id="modal-promo"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                    placeholder="AURA15"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white font-mono uppercase tracking-wider focus:outline-none focus:border-white"
                  />
                  {isPromoApplied && (
                    <span className="px-3 py-2 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] text-xs font-bold flex items-center">
                      -15% OK
                    </span>
                  )}
                </div>
              </div>

              {/* CONTACT DETAILS */}
              <div className="space-y-2.5 pt-1">
                <input
                  type="text"
                  required
                  placeholder={lang === 'es' ? 'Nombre completo *' : 'Full Name *'}
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-[#F5F2EB] placeholder-white/30 focus:outline-none focus:border-[#D8CFBC]"
                />
                <input
                  type="email"
                  required
                  placeholder={lang === 'es' ? 'Correo electrónico *' : 'Email Address *'}
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-[#F5F2EB] placeholder-white/30 focus:outline-none focus:border-[#D8CFBC]"
                />
                <textarea
                  rows={2}
                  placeholder={lang === 'es' ? 'Peticiones especiales, traslados o preferencias...' : 'Special requests, transfers, dietary notes...'}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-[#F5F2EB] placeholder-white/30 focus:outline-none focus:border-[#D8CFBC] resize-none"
                />
              </div>

              {/* ESTIMATE CARD */}
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 space-y-2 text-xs">
                <div className="flex justify-between text-[#EAE5D9]/70">
                  <span>{nights} {lang === 'es' ? 'noches' : 'nights'} &times; ${currentVilla.nightlyRateUsd} USD</span>
                  <span>${subtotalUsd} USD</span>
                </div>
                {isPromoApplied && (
                  <div className="flex justify-between text-[#25D366] font-medium">
                    <span>{lang === 'es' ? 'Descuento Cupón AURA15 (-15%):' : 'AURA15 Coupon Discount (-15%):'}</span>
                    <span>-${savingsUsd} USD</span>
                  </div>
                )}
                <div className="flex justify-between text-[#EAE5D9]/70">
                  <span>{lang === 'es' ? 'Desayuno orgánico en villa' : 'In-villa organic breakfast'}</span>
                  <span className="text-[#25D366] font-medium">{lang === 'es' ? 'Incluido' : 'Included'}</span>
                </div>
                <div className="pt-2 border-t border-white/10 flex items-baseline justify-between font-bold text-sm text-[#F5F2EB]">
                  <span>{lang === 'es' ? 'Total Estimado' : 'Estimated Total'}</span>
                  <span className="font-editorial text-2xl text-white">{displayTotal}</span>
                </div>
                <div className="text-[11px] text-[#D8CFBC] pt-1">
                  {lang === 'es'
                    ? `O en 12 cuotas sin intereses de ${monthlyCuota} / mes`
                    : `Or 12 interest-free installments of ${monthlyCuota} / mo`}
                </div>
              </div>

              {/* Bank Badges */}
              <div className="flex items-center justify-between text-[10px] text-[#D8CFBC]">
                <span>{lang === 'es' ? 'Bancos autorizados:' : 'Authorized banks:'}</span>
                <BankBadgesRow banks={['bcp', 'interbank', 'bbva', 'diners', 'scotiabank']} />
              </div>

              <div className="flex items-center gap-2 text-[10px] text-[#EAE5D9]/60 font-light">
                <ShieldCheck className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                <span>{lang === 'es' ? 'Reserva directa oficial con cancelación flexible 48h' : 'Official direct booking with flexible 48h cancellation'}</span>
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-white hover:bg-[#D8CFBC] text-[#121316] text-xs uppercase tracking-[0.2em] font-bold transition-all shadow-xl flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02]"
              >
                <span>{lang === 'es' ? 'Confirmar vía WhatsApp Concierge' : 'Confirm via WhatsApp Host'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        {/* BOTTOM METADATA */}
        <div className="pt-6 border-t border-white/10 text-[10px] uppercase tracking-widest text-[#EAE5D9]/50 flex justify-between">
          <span>AURA Sanctuary &middot; Paracas</span>
          <span>+51 986 849 173</span>
        </div>
      </aside>
    </div>
  );
};
