import React, { useState } from 'react';
import { Check, Calculator, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAura } from '../context/AuraContext';
import { VILLAS } from '../data/villasData';

interface BankOffer {
  id: string;
  name: string;
  cardImage: string;
  accentColor: string;
  discountPct: number;
  installmentsMax: number;
  perksEs: string[];
  perksEn: string[];
  termsEs: string;
  termsEn: string;
}

const BANK_OFFERS: BankOffer[] = [
  {
    id: 'bcp',
    name: 'BCP · Banco de Crédito',
    cardImage: '/images/brands/bcp-card.png',
    accentColor: '#002A8E',
    discountPct: 25,
    installmentsMax: 12,
    perksEs: [
      'Hasta 25% de descuento en tarifa de villa',
      'Hasta 12 cuotas sin intereses con Visa y Mastercard BCP',
      'Acumula Millas LATAM Pass en cada reserva',
      '20% de descuento en restaurantes de autor',
    ],
    perksEn: [
      'Up to 25% off nightly villa rates',
      'Up to 12 interest-free installments with BCP Visa/Mastercard',
      'Earn LATAM Pass miles on every booking',
      '20% off signature dining',
    ],
    termsEs: 'Válido para tarjetas de crédito BCP Visa y Mastercard emitidas en Perú.',
    termsEn: 'Valid for BCP Visa and Mastercard credit cards issued in Peru.',
  },
  {
    id: 'interbank',
    name: 'Interbank',
    cardImage: '/images/brands/interbank-card.webp',
    accentColor: '#00843D',
    discountPct: 25,
    installmentsMax: 12,
    perksEs: [
      'Hasta 25% de descuento directo en villas',
      'Hasta 12 cuotas sin intereses con todas las tarjetas Interbank',
      'Canje de Millas Benefit directo en el hotel',
      'Late check-out sin costo adicional sujeto a disponibilidad',
    ],
    perksEn: [
      'Up to 25% direct discount on private villas',
      'Up to 12 interest-free installments with all Interbank cards',
      'Redeem Benefit Miles directly on property',
      'Complimentary late check-out subject to availability',
    ],
    termsEs: 'Aplica para tarjetas Interbank Visa, Mastercard y American Express.',
    termsEn: 'Applies to Interbank Visa, Mastercard, and American Express cards.',
  },
  {
    id: 'bbva',
    name: 'BBVA Perú',
    cardImage: '/images/brands/bbva-card.webp',
    accentColor: '#004481',
    discountPct: 25,
    installmentsMax: 12,
    perksEs: [
      '25% de descuento en estadías de 2+ noches',
      'Hasta 12 cuotas sin intereses con Pagos Sin Intereses BBVA',
      'Puntos BBVA dobles en consumo de spa y gastronomía',
      'Botella de vino de reserva de bienvenida',
    ],
    perksEn: [
      '25% discount for stays of 2+ nights',
      'Up to 12 interest-free installments with BBVA Zero-Interest',
      'Double BBVA Points on spa and culinary experiences',
      'Complimentary welcome reserve wine',
    ],
    termsEs: 'Aplica para personas naturales con tarjetas de crédito BBVA Perú.',
    termsEn: 'Applies to retail cardholders with BBVA Peru credit cards.',
  },
  {
    id: 'diners',
    name: 'Diners Club',
    cardImage: '/images/brands/diners-card.png',
    accentColor: '#002F6C',
    discountPct: 22,
    installmentsMax: 6,
    perksEs: [
      '22% de descuento en villas y residencias',
      'Hasta 6 cuotas sin intereses con Diners Club Miles',
      'Acceso preferente al circuito hidrotermal del spa',
      'Desayuno artesanal a la carta incluido en la villa',
    ],
    perksEn: [
      '22% discount across villas and residences',
      'Up to 6 interest-free installments with Diners Miles',
      'Priority access to sanctuary thermal hydrotherapy circuit',
      'Complimentary artisanal breakfast served in villa',
    ],
    termsEs: 'Válido para tarjetas Diners Club emitidas en Perú.',
    termsEn: 'Valid for Diners Club cards issued in Peru.',
  },
  {
    id: 'scotiabank',
    name: 'Scotiabank',
    cardImage: '/images/brands/scotiabank-card.png',
    accentColor: '#EC111A',
    discountPct: 22,
    installmentsMax: 12,
    perksEs: [
      '22% de descuento en reservas de temporada',
      'Hasta 12 cuotas sin intereses con tarjetas Scotiabank',
      'Canje de Scotia Puntos',
      'Upgrade de villa a la siguiente categoría (sujeto a disponibilidad)',
    ],
    perksEn: [
      '22% discount on seasonal sanctuary stays',
      'Up to 12 interest-free installments with Scotiabank cards',
      'Scotia Points redemption eligible',
      'Complimentary villa room category upgrade upon arrival',
    ],
    termsEs: 'Aplica para tarjetas de crédito Scotiabank Visa y Mastercard.',
    termsEn: 'Applies to Scotiabank Visa and Mastercard credit cards.',
  },
];

export const BankBenefitsSection: React.FC = () => {
  const { lang, currency, exchangeRate, setBookingOpen, setTargetVillaId } = useAura();
  const [selectedBankId, setSelectedBankId] = useState<string>('bcp');
  const [selectedVillaId, setSelectedVillaId] = useState<string>(VILLAS[0].id);
  const [chosenInstallments, setChosenInstallments] = useState<number>(12);

  const activeBank = BANK_OFFERS.find((b) => b.id === selectedBankId) || BANK_OFFERS[0];
  const activeVilla = VILLAS.find((v) => v.id === selectedVillaId) || VILLAS[0];

  const regularRateUsd = activeVilla.nightlyRateUsd;
  const discountedRateUsd = Math.round(regularRateUsd * (1 - activeBank.discountPct / 100));
  const savingsUsd = regularRateUsd - discountedRateUsd;

  const monthlyPaymentUsd = (discountedRateUsd / chosenInstallments).toFixed(2);
  const monthlyPaymentPen = (Math.round(discountedRateUsd * exchangeRate) / chosenInstallments).toFixed(2);

  const handleApplyBank = () => {
    setTargetVillaId(activeVilla.id);
    setBookingOpen(true);
  };

  return (
    <section id="bancos" className="py-16 sm:py-20 px-6 sm:px-10 bg-[#0E0F12] text-[#F5F2EB] relative overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D8CFBC] font-medium block mb-2">
              03 / {lang === 'es' ? 'Facilidades de Pago & Alianzas' : 'Bank Partnerships & Installments'}
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-light tracking-tight text-[#F5F2EB]">
              {lang === 'es' ? 'Alianzas Bancarias Oficiales' : 'Official Banking Alliances'}
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-[13px] text-[#EAE5D9]/70 font-light leading-relaxed">
            {lang === 'es'
              ? 'Hasta 25% de descuento y difiere tu estadía en hasta 12 cuotas sin intereses con las principales entidades del Perú.'
              : 'Up to 25% discount and defer your luxury stay in up to 12 interest-free installments with Peru’s leading banks.'}
          </p>
        </div>

        {/* 1. BANK CARDS SELECTOR (Compact) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {BANK_OFFERS.map((bank) => {
            const isSelected = bank.id === selectedBankId;
            return (
              <button
                key={bank.id}
                type="button"
                onClick={() => {
                  setSelectedBankId(bank.id);
                  if (chosenInstallments > bank.installmentsMax) {
                    setChosenInstallments(bank.installmentsMax);
                  }
                }}
                className={`group relative p-3 sm:p-3.5 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-white/10 border-white/60 shadow-lg scale-[1.01]'
                    : 'bg-white/[0.02] border-white/10 hover:border-white/25 hover:bg-white/[0.04]'
                }`}
              >
                <div className="h-10 sm:h-12 flex items-center justify-center mb-2">
                  <img
                    src={bank.cardImage}
                    alt={bank.name}
                    className="max-h-9 sm:max-h-10 w-auto object-contain filter drop-shadow-sm group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="space-y-0.5">
                  <span className="font-bold text-[11px] text-white block truncate">{bank.name}</span>
                  <div className="flex items-center justify-between text-[9px] text-[#D8CFBC]">
                    <span className="font-semibold text-[#E6007E]">-{bank.discountPct}% DTO</span>
                    <span>{bank.installmentsMax} {lang === 'es' ? 'cuotas' : 'mo'}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* 2. REFINED BANK SIMULATOR CARD */}
        <div className="bg-[#14161A] border border-white/15 rounded-2xl p-5 sm:p-7 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* LEFT: PERKS */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={activeBank.cardImage}
                alt={activeBank.name}
                className="h-8 w-auto object-contain"
              />
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#D8CFBC] font-semibold block">
                  {lang === 'es' ? 'BENEFICIO SELECCIONADO' : 'SELECTED BENEFIT'}
                </span>
                <h3 className="font-bold text-sm text-white">{activeBank.name}</h3>
              </div>
            </div>

            <ul className="space-y-2 pt-1">
              {(lang === 'es' ? activeBank.perksEs : activeBank.perksEn).map((perk, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs text-[#EAE5D9]/85">
                  <div className="w-4 h-4 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 border-t border-white/10 text-[9px] text-[#D8CFBC]/60 italic">
              {lang === 'es' ? activeBank.termsEs : activeBank.termsEn}
            </div>
          </div>

          {/* RIGHT: COMPACT CALCULATOR */}
          <div className="lg:col-span-6 bg-[#0E0F12] border border-white/15 rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-white/10">
              <Calculator className="w-3.5 h-3.5 text-[#D8CFBC]" />
              <h4 className="font-bold text-[10px] uppercase tracking-widest text-[#F5F2EB]">
                {lang === 'es' ? 'Simulador de Cuotas Sin Intereses' : 'Zero-Interest Installment Simulator'}
              </h4>
            </div>

            {/* Villa Selector */}
            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider text-[#D8CFBC]/80 font-semibold block">
                {lang === 'es' ? 'Villa o Residencia:' : 'Villa or Residence:'}
              </label>
              <select
                value={selectedVillaId}
                onChange={(e) => setSelectedVillaId(e.target.value)}
                className="w-full bg-[#1A1C21] border border-white/20 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D8CFBC] cursor-pointer"
              >
                {VILLAS.map((villa) => (
                  <option key={villa.id} value={villa.id}>
                    {villa.name[lang]} — ${villa.nightlyRateUsd} USD / noche
                  </option>
                ))}
              </select>
            </div>

            {/* Installments Term Selector */}
            <div className="space-y-1">
              <label className="text-[9px] uppercase tracking-wider text-[#D8CFBC]/80 font-semibold block">
                {lang === 'es' ? 'Cuotas sin intereses:' : 'Interest-free installments:'}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[3, 6, activeBank.installmentsMax].filter((v, i, a) => a.indexOf(v) === i).map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setChosenInstallments(num)}
                    className={`py-1.5 px-2 rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                      chosenInstallments === num
                        ? 'bg-white text-[#121316] border-white shadow-sm'
                        : 'bg-[#1A1C21] text-[#EAE5D9]/80 border-white/15 hover:border-white/30'
                    }`}
                  >
                    {num} {lang === 'es' ? 'Cuotas' : 'Months'}
                  </button>
                ))}
              </div>
            </div>

            {/* Result */}
            <div className="bg-white/[0.04] rounded-xl p-3.5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-[11px] text-[#D8CFBC]/75">
                <span>{lang === 'es' ? 'Tarifa Regular:' : 'Regular Rate:'}</span>
                <span className="line-through">
                  {currency === 'PEN'
                    ? `S/ ${(regularRateUsd * exchangeRate).toLocaleString('es-PE')}`
                    : `$${regularRateUsd} USD`}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#E6007E] font-bold">
                <span>{lang === 'es' ? 'Descuento Tarjeta:' : 'Card Discount:'}</span>
                <span>
                  -{activeBank.discountPct}% (
                  {currency === 'PEN'
                    ? `Ahorras S/ ${Math.round(savingsUsd * exchangeRate)}`
                    : `Save $${savingsUsd} USD`}
                  )
                </span>
              </div>
              <div className="pt-2 border-t border-white/10 flex items-end justify-between">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#D8CFBC] font-semibold block">
                    {lang === 'es' ? `En ${chosenInstallments} cuotas de:` : `In ${chosenInstallments} installments of:`}
                  </span>
                  <div className="font-editorial text-2xl sm:text-3xl font-bold text-white leading-none pt-0.5">
                    {currency === 'PEN' ? `S/ ${monthlyPaymentPen}` : `$${monthlyPaymentUsd}`}
                    <span className="text-[10px] font-sans font-light text-[#D8CFBC]/70 ml-1">
                      / {lang === 'es' ? 'mes' : 'month'}
                    </span>
                  </div>
                </div>

                <div className="text-right text-[10px] text-[#25D366] font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  <span>0% {lang === 'es' ? 'Interés' : 'Interest'}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleApplyBank}
              className="w-full py-2.5 rounded-lg bg-white hover:bg-[#D8CFBC] text-[#121316] text-[10px] uppercase tracking-widest font-black transition-all shadow-md hover:scale-[1.01] cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>{lang === 'es' ? 'Aplicar Tarifa y Reservar' : 'Apply Rate & Reserve'}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
