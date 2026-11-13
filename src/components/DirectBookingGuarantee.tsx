import React from 'react';
import { ShieldCheck, Percent, Clock, Award, Star } from 'lucide-react';
import { useAura } from '../context/AuraContext';

export const DirectBookingGuarantee: React.FC = () => {
  const { lang } = useAura();

  const guarantees = [
    {
      icon: <Percent className="w-4 h-4 text-[#B87333]" />,
      titleEs: 'Mejor Tarifa Web Garantizada',
      titleEn: 'Best Direct Rate Guaranteed',
      descEs: 'Si encuentras un precio inferior en cualquier canal o agencia en línea, lo igualamos y te otorgamos 10% adicional.',
      descEn: 'If you find a lower rate on any online travel platform, we match it and grant you an additional 10% credit.',
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-[#B87333]" />,
      titleEs: 'Sin Gastos de Gestión Ni Ocultos',
      titleEn: 'Zero Hidden Fees or Markups',
      descEs: 'Transparencia absoluta: el precio final incluye impuestos de ley y todos los servicios descritos en tu villa.',
      descEn: 'Absolute clarity: the price you see is the price you pay, including all Peruvian hotel taxes and amenities.',
    },
    {
      icon: <Clock className="w-4 h-4 text-[#B87333]" />,
      titleEs: 'Cancelación Flexible 48h',
      titleEn: 'Flexible 48h Cancellation',
      descEs: 'Reprograma o cancela tu estadía sin penalidad hasta 48 horas antes de la fecha de llegada.',
      descEn: 'Reschedule or cancel your stay with zero penalty up to 48 hours prior to arrival.',
    },
    {
      icon: <Award className="w-4 h-4 text-[#B87333]" />,
      titleEs: 'Host Concierge Residencial 24/7',
      titleEn: 'Dedicated Residential Butler',
      descEs: 'Contacto directo con tu host asignado desde el instante de tu confirmación para personalizar tu arribo.',
      descEn: 'Direct WhatsApp and personal contact with your assigned resident host to curate every detail.',
    },
  ];

  const ratings = [
    {
      score: '9.9',
      max: '/ 10',
      labelEs: 'Booking.com',
      subEs: 'Excepcional · 340+ reseñas',
      subEn: 'Exceptional · 340+ reviews',
    },
    {
      score: '5.0',
      max: '/ 5.0',
      labelEs: 'TripAdvisor',
      subEs: "Travellers' Choice Best 2025",
      subEn: "Travellers' Choice Best 2025",
    },
    {
      score: 'Forbes',
      max: 'Guide',
      labelEs: 'Forbes Travel Guide',
      subEs: 'Recomendado 2025',
      subEn: 'Recommended 2025',
    },
    {
      score: 'Condé',
      max: 'Nast',
      labelEs: 'Condé Nast Traveler',
      subEs: "Readers' Choice Top 10",
      subEn: "Readers' Choice Top 10",
    },
  ];

  return (
    <section className="py-14 sm:py-18 px-6 sm:px-10 bg-[#0A0B0D] text-[#F5F2EB] border-t border-b border-white/10">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* TOP: 4 GUARANTEES */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-8 space-y-1.5">
            <span className="text-[9px] uppercase tracking-[0.3em] text-[#D8CFBC] font-mono font-bold">
              {lang === 'es' ? 'COMPROMISO DE EXCELENCIA' : 'COMMITMENT TO EXCELLENCE'}
            </span>
            <h3 className="font-editorial text-2xl sm:text-4xl font-light text-white">
              {lang === 'es' ? '¿Por qué reservar directo en AURA?' : 'Why Book Directly with AURA?'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {guarantees.map((item, idx) => (
              <div
                key={idx}
                className="bg-white/[0.02] border border-white/10 rounded-xl p-4 space-y-2 hover:border-white/20 transition-all"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  {item.icon}
                </div>
                <h4 className="font-bold text-xs text-white pt-0.5">
                  {lang === 'es' ? item.titleEs : item.titleEn}
                </h4>
                <p className="text-[11px] text-[#EAE5D9]/70 leading-relaxed font-light">
                  {lang === 'es' ? item.descEs : item.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM: 4 VERIFIED AUTHORITY RATINGS */}
        <div className="pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
          {ratings.map((rate, idx) => (
            <div key={idx} className="space-y-0.5">
              <div className="flex items-center justify-center gap-1 font-editorial text-3xl sm:text-4xl font-bold text-white">
                <span>{rate.score}</span>
                <span className="text-[10px] font-sans text-[#D8CFBC]/60 font-light">{rate.max}</span>
              </div>
              <div className="flex items-center justify-center gap-0.5 text-[#B87333]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-2.5 h-2.5 fill-current" />
                ))}
              </div>
              <span className="font-bold text-[11px] uppercase tracking-wider text-white block pt-0.5">
                {rate.labelEs}
              </span>
              <span className="text-[10px] text-[#EAE5D9]/60 block">
                {lang === 'es' ? rate.subEs : rate.subEn}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
