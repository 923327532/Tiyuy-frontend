'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface FilterOption {
  value: string;
  label: string;
  dot?: string;
}

interface FilterDropdownProps {
  value: string;
  onChange: (val: string) => void;
  options: FilterOption[];
  icon?: React.ReactNode;
}

export function FilterDropdown({ value, onChange, options, icon }: FilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    const close = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`flex h-9 w-full items-center justify-between gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-all ${
          open || value
            ? 'border-teal-600/80 bg-teal-50/30 text-slate-900 ring-2 ring-teal-500/15'
            : 'border-slate-200/90 bg-white text-slate-700 shadow-2xs hover:border-slate-300'
        }`}
      >
        <span className="flex min-w-0 items-center gap-1.5 truncate">
          {icon}
          {selected.dot && <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${selected.dot}`} />}
          <span className="truncate">{selected.label}</span>
        </span>
        <ChevronDown className={`h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform ${open ? 'rotate-180 text-teal-700' : ''}`} />
      </button>

      {open && (
        <div className="absolute left-0 z-40 mt-1.5 min-w-[175px] overflow-hidden rounded-xl border border-slate-200/90 bg-white p-1 shadow-xl shadow-slate-900/10">
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => { onChange(opt.value); setOpen(false); }}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                  active ? 'bg-teal-50/80 font-semibold text-teal-900' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className="flex items-center gap-2">
                  {opt.dot && <span className={`h-2 w-2 rounded-full ${opt.dot}`} />}
                  <span>{opt.label}</span>
                </span>
                {active && <Check className="h-3.5 w-3.5 text-teal-700" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
