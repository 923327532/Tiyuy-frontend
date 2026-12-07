'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

export type CurrencyCode = 'PEN' | 'USD';

interface ExchangeRateData {
  buyRate: number;
  sellRate: number;
  periodDate: string;
  source: string;
}

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  toggleCurrency: () => void;
  rate: ExchangeRateData;
  convert: (amount: number, from?: CurrencyCode) => number;
  formatMoney: (amount: number, baseCurrency?: CurrencyCode, options?: { compact?: boolean; decimals?: number }) => string;
  formatDual: (amount: number, baseCurrency?: CurrencyCode) => { primary: string; secondary: string };
}

const DEFAULT_RATE: ExchangeRateData = {
  buyRate: 3.47,
  sellRate: 3.477,
  periodDate: 'BCRP',
  source: 'DEFAULT',
};

declare global {
  interface Window {
    __TIYUY_CURRENCY__?: {
      currency: CurrencyCode;
      sellRate: number;
    };
  }
}

function syncGlobalCurrency(currency: CurrencyCode, sellRate: number) {
  if (typeof window !== 'undefined') {
    window.__TIYUY_CURRENCY__ = { currency, sellRate };
  }
}

export function formatGlobalMoney(
  amount: number | undefined | null,
  baseCurrency: CurrencyCode = 'PEN',
  options?: { compact?: boolean; decimals?: number }
): string {
  const val = typeof amount === 'number' && !Number.isNaN(amount) ? amount : 0;
  const active: CurrencyCode =
    typeof window !== 'undefined' && window.__TIYUY_CURRENCY__?.currency
      ? window.__TIYUY_CURRENCY__.currency
      : 'PEN';
  const tc =
    typeof window !== 'undefined' && window.__TIYUY_CURRENCY__?.sellRate
      ? window.__TIYUY_CURRENCY__.sellRate
      : 3.477;

  const converted =
    baseCurrency === active ? val : baseCurrency === 'PEN' ? val / tc : val * tc;

  const compact = options?.compact ?? false;
  const decimals = options?.decimals ?? (compact ? 1 : Number.isInteger(converted) ? 0 : 2);

  const formatted = new Intl.NumberFormat('es-PE', {
    minimumFractionDigits: compact ? 0 : decimals,
    maximumFractionDigits: decimals,
    notation: compact && Math.abs(converted) >= 1_000_000 ? 'compact' : 'standard',
  }).format(converted);

  return active === 'PEN' ? `S/ ${formatted}` : `$ ${formatted}`;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>('PEN');
  const [rate, setRate] = useState<ExchangeRateData>(DEFAULT_RATE);

  useEffect(() => {
    const saved = localStorage.getItem('tiyuy_currency') as CurrencyCode | null;
    const initial: CurrencyCode = saved === 'USD' ? 'USD' : 'PEN';
    setCurrencyState(initial);
    syncGlobalCurrency(initial, DEFAULT_RATE.sellRate);

    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
    fetch(`${apiBase}/api/v1/exchange-rate`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.sellRate) {
          const sell = Number(data.sellRate);
          setRate({
            buyRate: Number(data.buyRate || sell),
            sellRate: sell,
            periodDate: data.periodDate || 'BCRP',
            source: data.source || 'BCRP_SBS',
          });
          syncGlobalCurrency(initial, sell);
        }
      })
      .catch(() => {});
  }, []);

  const setCurrency = useCallback(
    (next: CurrencyCode) => {
      syncGlobalCurrency(next, rate.sellRate);
      setCurrencyState(next);
      localStorage.setItem('tiyuy_currency', next);
    },
    [rate.sellRate]
  );

  const toggleCurrency = useCallback(() => {
    setCurrencyState((prev) => {
      const next = prev === 'PEN' ? 'USD' : 'PEN';
      syncGlobalCurrency(next, rate.sellRate);
      localStorage.setItem('tiyuy_currency', next);
      return next;
    });
  }, [rate.sellRate]);

  const convert = useCallback(
    (amount: number, from: CurrencyCode = 'PEN') => {
      if (!amount || Number.isNaN(amount)) return 0;
      if (from === currency) return amount;
      const tc = rate.sellRate || 3.477;
      return from === 'PEN' ? amount / tc : amount * tc;
    },
    [currency, rate.sellRate]
  );

  const formatMoney = useCallback(
    (amount: number, baseCurrency: CurrencyCode = 'PEN', options?: { compact?: boolean; decimals?: number }) => {
      syncGlobalCurrency(currency, rate.sellRate);
      return formatGlobalMoney(amount, baseCurrency, options);
    },
    [currency, rate.sellRate]
  );

  const formatDual = useCallback(
    (amount: number, baseCurrency: CurrencyCode = 'PEN') => {
      const primary = formatMoney(amount, baseCurrency);
      const otherCurrency: CurrencyCode = currency === 'PEN' ? 'USD' : 'PEN';
      const tc = rate.sellRate || 3.477;
      const secondaryVal =
        baseCurrency === otherCurrency
          ? amount
          : baseCurrency === 'PEN'
          ? amount / tc
          : amount * tc;
      const formattedSec = new Intl.NumberFormat('es-PE', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(secondaryVal);

      return {
        primary,
        secondary: `≈ ${otherCurrency === 'PEN' ? 'S/' : '$'} ${formattedSec}`,
      };
    },
    [currency, formatMoney, rate.sellRate]
  );

  return (
    <CurrencyContext.Provider
      value={{ currency, setCurrency, toggleCurrency, rate, convert, formatMoney, formatDual }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    return {
      currency: 'PEN' as CurrencyCode,
      setCurrency: () => {},
      toggleCurrency: () => {},
      rate: DEFAULT_RATE,
      convert: (amount: number) => amount,
      formatMoney: (amount: number, base: CurrencyCode = 'PEN', options?: { compact?: boolean; decimals?: number }) =>
        formatGlobalMoney(amount, base, options),
      formatDual: (amount: number, base: CurrencyCode = 'PEN') => ({
        primary: formatGlobalMoney(amount, base),
        secondary: '',
      }),
    };
  }
  return ctx;
}