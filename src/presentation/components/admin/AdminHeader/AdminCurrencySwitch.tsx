'use client';

import { useState, useRef, useEffect } from 'react';
import { ArrowLeftRight, TrendingUp } from 'lucide-react';
import { useCurrency } from '@/presentation/context/CurrencyContext';

export function AdminCurrencySwitch() {
  const { currency, setCurrency, rate } = useCurrency();
  const [showInfo, setShowInfo] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showInfo) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowInfo(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [showInfo]);

  return (
    <div ref={wrapperRef} className="relative flex shrink-0 items-center">
      {/* Píldora dual unificada para móvil y escritorio */}
      <div className="flex h-9 shrink-0 items-center gap-0.5 rounded-xl border border-slate-700/75 bg-slate-800/80 p-0.5 shadow-inner sm:h-10 sm:gap-1 sm:rounded-2xl sm:p-1">
        <button
          type="button"
          onClick={() => setCurrency('PEN')}
          aria-pressed={currency === 'PEN'}
          className={`flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold tracking-wide transition-all duration-200 sm:rounded-xl ${
            currency === 'PEN'
              ? 'bg-slate-950 text-white shadow-sm ring-1 ring-emerald-500/40'
              : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              currency === 'PEN' ? 'bg-emerald-400' : 'bg-transparent'
            }`}
          />
          <span className="hidden xl:inline text-[10px] font-medium text-slate-400">PEN</span>
          <span>S/</span>
        </button>

        <button
          type="button"
          onClick={() => setCurrency('USD')}
          aria-pressed={currency === 'USD'}
          className={`flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold tracking-wide transition-all duration-200 sm:rounded-xl ${
            currency === 'USD'
              ? 'bg-slate-950 text-white shadow-sm ring-1 ring-emerald-500/40'
              : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              currency === 'USD' ? 'bg-emerald-400' : 'bg-transparent'
            }`}
          />
          <span className="hidden xl:inline text-[10px] font-medium text-slate-400">USD</span>
          <span>$</span>
        </button>

        <div className="hidden h-4 w-px bg-slate-700/80 md:block" />

        <button
          type="button"
          onClick={() => setShowInfo((prev) => !prev)}
          title="Ver detalle del Tipo de Cambio BCRP"
          className="hidden h-8 items-center gap-1.5 rounded-xl px-2.5 text-[11px] font-medium text-slate-300 transition hover:bg-slate-700/50 hover:text-white md:flex"
        >
          <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
          <span className="tabular-nums font-semibold tracking-tight">
            {rate.sellRate.toFixed(3)}
          </span>
        </button>
      </div>

      {/* Popover ejecutivo con Compra / Venta BCRP */}
      {showInfo && (
        <div className="absolute right-0 top-12 z-50 w-64 overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 p-3.5 text-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 ring-1 ring-emerald-500/30">
                <ArrowLeftRight className="h-3.5 w-3.5 text-emerald-400" />
              </span>
              <div>
                <p className="text-xs font-bold text-white">Tipo de Cambio SBS</p>
                <p className="text-[10px] text-slate-400">Fuente: BCRP · {rate.periodDate}</p>
              </div>
            </div>
            <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-400">
              Activo
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-2.5">
              <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                Compra
              </p>
              <p className="mt-0.5 text-sm font-bold tabular-nums text-slate-100">
                S/ {rate.buyRate.toFixed(3)}
              </p>
            </div>
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-2.5">
              <p className="text-[10px] font-medium uppercase tracking-wider text-emerald-400">
                Venta (Activa)
              </p>
              <p className="mt-0.5 text-sm font-bold tabular-nums text-white">
                S/ {rate.sellRate.toFixed(3)}
              </p>
            </div>
          </div>

          <p className="mt-2.5 text-[10px] leading-relaxed text-slate-400">
            Todos los montos del panel se convierten en tiempo real usando la tasa venta oficial.
          </p>
        </div>
      )}
    </div>
  );
}