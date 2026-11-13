import React, { useState } from 'react';
import { ShieldCheck, Calculator, ArrowRight, Check } from 'lucide-react';
import { useAura } from '../context/AuraContext';
import { VILLAS } from '../data/villasData';
import { BankBadge, BankId } from '../components/OfficialBankBadges';

interface BankDetail {
  id: BankId;
  name: string;
  badge: React.ReactNode;
  maxInstallments: number;
  availableInstallments: number[];
  benefitsEs: string[];
  benefitsEn: string[];
  cardTypesEs: string;
  cardTypesEn: string;
  termsEs: string;
  termsEn: string;
}

const BANK_DETAILS: BankDetail[] = [
  {
    id: 'bcp',
    name: 'BCP · Banco de Crédito del Perú',
    badge: <BankBadge bank="bcp" className="h-6" />,
    maxInstallments: 12,
    availableInstallments: [3, 6, 9, 12],
    benefitsEs: [
      'Hasta 12 cuotas sin intereses en todas las villas y paquetes de autor',
      'Acumula Millas LATAM Pass con cada reserva directa',
      '20% de descuento en carta abierta del Restaurante Fuego & Origen',
      'Early check-in prioritario sujeto a disponibilidad',
    ],
    benefitsEn: [
      'Up to 12 interest-free installments on all villas and curated packages',
      'Earn LATAM Pass miles on every direct reservation',
      '20% dining discount at Fuego & Origen restaurant',
      'Priority early check-in subject to availability',
    ],
    cardTypesEs: 'Válido para tarjetas de crédito BCP Visa y American Express emitidas en Perú.',
    cardTypesEn: 'Valid for BCP Visa and American Express credit cards issued in Peru.',
    termsEs: 'Aplica para compras presenciales y reservas en línea. TEA y TCEA 0.00%. No aplica comisiones por fraccionamiento.',
    termsEn: 'Valid for online and on-property bookings. TEA & TCEA 0.00%. Zero installment processing fees.',
  },
  {
    id: 'interbank',
    name: 'Interbank',
    badge: <BankBadge bank="interbank" className="h-6" />,
    maxInstallments: 12,
    availableInstallments: [3, 6, 12],
    benefitsEs: [
      'Hasta 12 cuotas sin intereses con tarjetas Visa y Mastercard Interbank',
      'Canje de Millas Benefit directo al momento de reservar',
      'Cóctel botánico de bienvenida de autor en terraza para dos comensales',
      '15% de descuento en tratamientos del baño termal',
    ],
    benefitsEn: [
      'Up to 12 zero-interest installments with Interbank Visa & Mastercard',
      'Direct Benefit Miles redemption at time of booking',
      'Complimentary welcome craft botanical cocktail for two on terrace',
      '15% discount on bathhouse thermal spa rituals',
    ],
    cardTypesEs: 'Válido para todas las tarjetas de crédito Interbank titulares y adicionales.',
    cardTypesEn: 'Valid for all primary and additional Interbank credit cards.',
    termsEs: 'Financiamiento directo en cuotas sin cobro de interés compensatorio ni moratorio cuando se paga a tiempo.',
    termsEn: 'Direct installment financing with zero compensatory interest when paid on due dates.',
  },
  {
    id: 'bbva',
    name: 'BBVA Perú',
    badge: <BankBadge bank="bbva" className="h-6" />,
    maxInstallments: 12,
    availableInstallments: [3, 6, 12],
    benefitsEs: [
      'Programa Pagos Sin Intereses en 3, 6 y 12 meses',
      'Acumula Puntos BBVA en cada reserva directa web',
      'Late check-out sin costo adicional hasta las 2:00 PM',
      'Degustación de vinos orgánicos en cava guiada por sommelier',
    ],
    benefitsEn: [
      'BBVA "Pagos Sin Intereses" program across 3, 6, and 12 months',
      'Accumulate BBVA Points on direct web reservations',
      'Complimentary extended check-out until 2:00 PM',
      'Guided organic wine tasting flight in subterranean cellar',
    ],
    cardTypesEs: 'Aplica a tarjetas de crédito BBVA Visa y Mastercard emitidas en el territorio nacional.',
    cardTypesEn: 'Applies to BBVA Visa and Mastercard credit cards issued in Peru.',
    termsEs: 'No acumulable con otras promociones del banco. TCEA 0.00% referencial calculada a 12 meses.',
    termsEn: 'Referential TCEA 0.00% calculated over a 12-month period.',
  },
  {
    id: 'diners',
    name: 'Diners Club Perú',
    badge: <BankBadge bank="diners" className="h-6" />,
    maxInstallments: 12,
    availableInstallments: [3, 6, 12],
    benefitsEs: [
      'Hasta 12 cuotas sin intereses con tarjetas Diners Club y Diners Miles',
      'Doble acumulación de Millas Club en estadías superiores a 2 noches',
      'Atención preferente en sala VIP de recepción',
      'Traslado de equipaje prioritario en vehículo eléctrico privado',
    ],
    benefitsEn: [
      'Up to 12 interest-free installments with Diners Club & Diners Miles',
      'Double Club Miles on stays of 2 nights or more',
      'VIP lounge priority check-in reception',
      'Priority luggage dispatch in private electric cart',
    ],
    cardTypesEs: 'Válido para tarjetas Diners Club International, Miles y Miles Special Edition.',
    cardTypesEn: 'Valid for Diners Club International, Miles, and Special Edition cards.',
    termsEs: 'Beneficio exclusivo para tarjetas emitidas por Diners Club Perú S.A.',
    termsEn: 'Exclusive benefit for cards issued by Diners Club Peru S.A.',
  },
  {
    id: 'scotiabank',
    name: 'Scotiabank Perú',
    badge: <BankBadge bank="scotiabank" className="h-6" />,
    maxInstallments: 6,
    availableInstallments: [3, 6],
    benefitsEs: [
      'Hasta 6 cuotas sin intereses con tarjetas Visa y Mastercard Scotiabank',
      'Acumula Scotia Puntos en cada consumo dentro del santuario',
      'Cesta de bienvenida con frutos secos del valle de Ica y chocolates finos',
      'Tarifa preferente en expedición marítima a Islas Ballestas',
    ],
    benefitsEn: [
      'Up to 6 interest-free installments with Scotia Visa and Mastercard',
      'Earn Scotia Points on all resort experiences',
      'Artisanal Ica Valley welcome basket with fine chocolate',
      'Preferred rate for private Ballestas yacht expedition',
    ],
    cardTypesEs: 'Válido para tarjetas de crédito personales Scotiabank Perú.',
    cardTypesEn: 'Valid for personal Scotiabank Peru credit cards.',
    termsEs: 'Sujeto a evaluación crediticia y línea disponible en la tarjeta.',
    termsEn: 'Subject to credit evaluation and available card credit line.',
  },
];

export const BankAlliancesPage: React.FC = () => {
  const { lang, currency, exchangeRate, setBookingOpen, setTargetVillaId } = useAura();

  const [selectedBankId, setSelectedBankId] = useState<string>('bcp');
  const [selectedVillaId, setSelectedVillaId] = useState<string>('dune-pool-villa');
  const [customNights, setCustomNights] = useState<number>(2);
  const [selectedInstallments, setSelectedInstallments] = useState<number>(12);

  const selectedVilla = VILLAS.find((v) => v.id === selectedVillaId) || VILLAS[0];
  const selectedBank = BANK_DETAILS.find((b) => b.id === selectedBankId) || BANK_DETAILS[0];

  // Total calculation
  const totalAmountUsd = selectedVilla.nightlyRateUsd * customNights;
  const monthlyAmountUsd = Math.round(totalAmountUsd / selectedInstallments);

  const displayTotal =
    currency === 'PEN'
      ? `S/ ${Math.round(totalAmountUsd * exchangeRate).toLocaleString('es-PE')}`
      : `$${totalAmountUsd.toLocaleString('en-US')} USD`;

  const displayMonthly =
    currency === 'PEN'
      ? `S/ ${Math.round(monthlyAmountUsd * exchangeRate).toLocaleString('es-PE')}`
      : `$${monthlyAmountUsd.toLocaleString('en-US')} USD`;

  const handleProceedBooking = () => {
    setTargetVillaId(selectedVilla.id);
    setBookingOpen(true);
  };

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#0A0B0D] text-[#F5F2EB] min-h-screen">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-12">
        {/* HEADER */}
        <div className="space-y-4 max-w-3xl">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#D8CFBC] font-mono">
            {lang === 'es' ? 'Facilidades de Pago Oficiales' : 'Official Payment Alliances'}
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-light tracking-tight text-white leading-[1.05]">
            {lang === 'es' ? 'Cuotas Sin Intereses' : '0% Interest Installments'}
          </h1>
          <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
            {lang === 'es'
              ? 'Disfruta de la máxima privacidad de AURA Sanctuary dividiendo el pago de tu estadía en hasta 12 cuotas fijas sin comisiones ni intereses (TEA/TCEA 0.00%) a través de nuestras alianzas bancarias oficiales con BCP, Interbank, BBVA, Diners Club y Scotiabank.'
              : 'Experience the absolute quietude of AURA Sanctuary by financing your stay in up to 12 fixed installments with zero commissions or interest (0.00% TEA/TCEA) through our official Peruvian banking alliances.'}
          </p>
        </div>

        {/* 1. INTERACTIVE 0% INSTALLMENT CALCULATOR */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#121316] border border-white/10 shadow-2xl space-y-8">
          <div className="flex items-center gap-2.5 pb-4 border-b border-white/10">
            <Calculator className="w-5 h-5 text-[#D8CFBC]" />
            <h2 className="font-editorial text-2xl font-light text-white">
              {lang === 'es' ? 'Simulador de Cuotas Sin Intereses' : '0% Installment Simulator'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Input Controls */}
            <div className="lg:col-span-7 space-y-6 text-xs">
              {/* Select Villa */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-white/50 font-mono block">
                  {lang === 'es' ? '1. Selecciona tu Santuario / Villa' : '1. Choose Villa'}
                </label>
                <select
                  value={selectedVillaId}
                  onChange={(e) => setSelectedVillaId(e.target.value)}
                  className="w-full bg-[#0A0B0D] border border-white/10 rounded-lg p-3 text-white text-xs font-medium focus:outline-none focus:border-[#D8CFBC] cursor-pointer"
                >
                  {VILLAS.map((villa) => (
                    <option key={villa.id} value={villa.id}>
                      {villa.name[lang]} — {currency === 'PEN' ? `S/ ${Math.round(villa.nightlyRateUsd * exchangeRate)}/noche` : `$${villa.nightlyRateUsd} USD/night`}
                    </option>
                  ))}
                </select>
              </div>

              {/* Number of Nights */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-[10px] uppercase tracking-wider text-white/50 font-mono">
                    {lang === 'es' ? '2. Duración de la Estadía' : '2. Length of Stay'}
                  </label>
                  <span className="font-mono text-white font-bold">{customNights} {lang === 'es' ? 'noches' : 'nights'}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="7"
                  value={customNights}
                  onChange={(e) => setCustomNights(Number(e.target.value))}
                  className="w-full accent-white cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-white/40 font-mono">
                  <span>1 noche</span>
                  <span>3 noches (Recomendado)</span>
                  <span>7 noches</span>
                </div>
              </div>

              {/* Select Bank */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-white/50 font-mono block">
                  {lang === 'es' ? '3. Selecciona tu Banco' : '3. Select Bank'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {BANK_DETAILS.map((bank) => {
                    const isSelected = selectedBankId === bank.id;
                    return (
                      <button
                        key={bank.id}
                        type="button"
                        onClick={() => {
                          setSelectedBankId(bank.id);
                          if (!bank.availableInstallments.includes(selectedInstallments)) {
                            setSelectedInstallments(bank.availableInstallments[bank.availableInstallments.length - 1]);
                          }
                        }}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between h-20 ${
                          isSelected
                            ? 'bg-white/10 border-white text-white'
                            : 'bg-white/[0.02] border-white/10 text-white/60 hover:border-white/30'
                        }`}
                      >
                        <div className="scale-90 origin-top-left">{bank.badge}</div>
                        <span className="text-[10px] font-medium block truncate mt-1">
                          {bank.name.split('·')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Installments Option */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-white/50 font-mono block">
                  {lang === 'es' ? '4. Número de Cuotas Sin Intereses' : '4. Number of Installments'}
                </label>
                <div className="flex gap-2">
                  {selectedBank.availableInstallments.map((cuota) => {
                    const isSelected = selectedInstallments === cuota;
                    return (
                      <button
                        key={cuota}
                        type="button"
                        onClick={() => setSelectedInstallments(cuota)}
                        className={`flex-1 py-2.5 rounded-lg border text-xs font-mono font-bold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-white text-black border-white'
                            : 'bg-white/5 text-white/70 border-white/10 hover:border-white/30'
                        }`}
                      >
                        {cuota} {lang === 'es' ? 'Cuotas' : 'Months'}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Results Card */}
            <div className="lg:col-span-5 bg-[#0A0B0D] border border-white/15 rounded-xl p-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-[10px] uppercase tracking-widest text-[#25D366] font-mono font-bold block">
                  {lang === 'es' ? 'Plan de Pago Calculado' : 'Calculated Payment Plan'}
                </span>

                <div>
                  <span className="text-[11px] text-white/50 block">
                    {lang === 'es' ? 'Monto Total de la Estadía' : 'Total Stay Amount'}
                  </span>
                  <span className="text-xl font-bold font-mono text-white">
                    {displayTotal}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                  <span className="text-[11px] text-white/60 block">
                    {lang === 'es' ? `Tu cuota mensual en ${selectedInstallments} meses:` : `Your monthly payment in ${selectedInstallments} months:`}
                  </span>
                  <div className="text-3xl font-bold font-mono text-[#D8CFBC]">
                    {displayMonthly}
                  </div>
                  <span className="text-[10px] text-[#25D366] font-mono block pt-1">
                    ✓ TEA 0.00% · TCEA 0.00% · Cero comisiones
                  </span>
                </div>

                <div className="space-y-2 text-[11px] text-white/70">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>{selectedBank.cardTypesEs}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>{lang === 'es' ? 'Acumulación oficial de millas o puntos' : 'Earn official points or airline miles'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>{lang === 'es' ? 'Cancelación flexible según política directa' : 'Flexible cancellation policy'}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleProceedBooking}
                className="w-full py-3 px-6 rounded-lg bg-white text-black hover:bg-[#D8CFBC] text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                <span>{lang === 'es' ? 'Reservar con esta Cuota' : 'Book with this Installment'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 2. OFFICIAL BANK CARDS DETAILED LIST */}
        <div className="space-y-6 pt-6">
          <div className="space-y-1">
            <h2 className="font-editorial text-2xl font-light text-white">
              {lang === 'es' ? 'Condiciones por Entidad Bancaria' : 'Terms by Banking Institution'}
            </h2>
            <p className="text-xs text-white/60">
              {lang === 'es'
                ? 'Conoce a detalle los beneficios adicionales otorgados por cada entidad financiera aliada.'
                : 'Discover additional privileges granted by each of our official allied banking partners.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BANK_DETAILS.map((bank) => (
              <div
                key={bank.id}
                className="p-6 rounded-xl bg-[#121316] border border-white/10 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <div className="h-6 flex items-center">{bank.badge}</div>
                    <span className="text-[10px] font-mono text-[#D8CFBC] uppercase font-bold">
                      {lang === 'es' ? `Hasta ${bank.maxInstallments} Cuotas` : `Up to ${bank.maxInstallments} Months`}
                    </span>
                  </div>

                  <h3 className="text-sm font-semibold text-white">{bank.name}</h3>

                  <div className="space-y-1.5 text-xs text-white/80">
                    {(lang === 'es' ? bank.benefitsEs : bank.benefitsEn).map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#25D366] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5 space-y-1 text-[10px] text-white/50 leading-relaxed font-mono">
                  <p>{lang === 'es' ? bank.cardTypesEs : bank.cardTypesEn}</p>
                  <p>{lang === 'es' ? bank.termsEs : bank.termsEn}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. LEGAL REGULATORY DISCLAIMER */}
        <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 text-[11px] text-white/50 leading-relaxed space-y-2">
          <div className="flex items-center gap-2 text-white/80 font-medium">
            <ShieldCheck className="w-4 h-4 text-[#D8CFBC]" />
            <span>{lang === 'es' ? 'Transparencia & Marco Regulatorio' : 'Regulatory Transparency'}</span>
          </div>
          <p>
            {lang === 'es'
              ? 'Promoción de cuotas sin intereses válida para estadías reservadas en AURA Sanctuary & Private Villas a través de sus canales directos (web y concierge telefónico). Tasa de Interés Efectiva Anual (TEA) 0.00% y Tasa de Costo Efectivo Anual (TCEA) 0.00%. En caso de pagos posteriores a la fecha de vencimiento o fraccionamiento externo, aplicarán las tasas y comisiones regulares estipuladas por el contrato de cada entidad bancaria emisora supervisada por la SBS.'
              : 'Zero-interest installment promotion valid for direct bookings at AURA Sanctuary & Private Villas. Annual Effective Interest Rate (TEA) 0.00% and Total Effective Annual Cost (TCEA) 0.00%. Subject to terms of the issuing banking institutions supervised by the SBS.'}
          </p>
        </div>
      </div>
    </div>
  );
};
