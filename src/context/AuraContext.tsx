import React, { createContext, useContext, useState } from 'react';
import { Villa } from '../data/villasData';

export type Lang = 'es' | 'en';
export type Currency = 'USD' | 'PEN';

interface AuraContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  exchangeRate: number; // 1 USD = 3.75 PEN
  formatPrice: (amountUsd: number) => string;
  selectedVilla: Villa | null;
  setSelectedVilla: (villa: Villa | null) => void;
  bookingOpen: boolean;
  setBookingOpen: (open: boolean) => void;
  targetVillaId: string;
  setTargetVillaId: (id: string) => void;
  appliedPromoCode: string;
  setAppliedPromoCode: (code: string) => void;
  isClubMember: boolean;
  setIsClubMember: (isMember: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  buildWhatsAppUrl: (message: string) => string;
}

const AuraContext = createContext<AuraContextType | undefined>(undefined);

export const AuraProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>('es');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [selectedVilla, setSelectedVilla] = useState<Villa | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [targetVillaId, setTargetVillaId] = useState<string>('dune-pool-villa');
  const [appliedPromoCode, setAppliedPromoCode] = useState<string>('AURA15');
  const [isClubMember, setIsClubMember] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const exchangeRate = 3.75;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const formatPrice = (amountUsd: number) => {
    if (currency === 'PEN') {
      const pen = Math.round(amountUsd * exchangeRate);
      return `S/ ${pen.toLocaleString('es-PE')}`;
    }
    return `$${amountUsd.toLocaleString('en-US')} USD`;
  };

  const buildWhatsAppUrl = (message: string) => {
    const phone = '51986849173';
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  return (
    <AuraContext.Provider
      value={{
        lang,
        setLang,
        currency,
        setCurrency,
        exchangeRate,
        formatPrice,
        selectedVilla,
        setSelectedVilla,
        bookingOpen,
        setBookingOpen,
        targetVillaId,
        setTargetVillaId,
        appliedPromoCode,
        setAppliedPromoCode,
        isClubMember,
        setIsClubMember,
        toastMessage,
        showToast,
        buildWhatsAppUrl,
      }}
    >
      {children}
      {toastMessage && (
        <div className="fixed bottom-24 right-6 z-50 bg-[#121316] text-[#F5F2EB] px-5 py-3 rounded-xl border border-white/20 shadow-2xl backdrop-blur-xl animate-fade-in flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#B87333]" />
          <span className="text-xs font-medium tracking-wide">{toastMessage}</span>
        </div>
      )}
    </AuraContext.Provider>
  );
};

export const useAura = () => {
  const context = useContext(AuraContext);
  if (!context) {
    throw new Error('useAura must be used within an AuraProvider');
  }
  return context;
};
