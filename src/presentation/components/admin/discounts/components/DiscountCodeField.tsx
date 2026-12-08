'use client';

import { useEffect, useState } from 'react';
import { KeyRound, Check } from 'lucide-react';
import { useGenerateDiscountCode } from '@/presentation/hooks/useAdmin';
import { useGenerateDeveloperDiscountCode } from '@/presentation/hooks/admin/useDevelopers';

interface Props {
  value: string;
  onChange: (value: string) => void;
  applicability?: string;
  generator?: 'admin' | 'developer';
  label?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  helperText?: string;
  inputClassName?: string;
  labelClassName?: string;
  buttonClassName?: string;
  /** Clave que, al cambiar, reinicia el estado de generación (ej. key del modal). */
  resetKey?: string | number;
}

const defaultInputClass =
  'w-full px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500';
const defaultLabelClass = 'text-xs font-semibold text-gray-700';
const defaultButtonClass =
  'inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold tracking-wide text-slate-700 shadow-sm transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 disabled:cursor-not-allowed disabled:opacity-60';
const generatedButtonClass =
  'inline-flex h-10 items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 text-xs font-semibold tracking-wide text-emerald-700 shadow-sm cursor-not-allowed opacity-60';

export function DiscountCodeField({
  value,
  onChange,
  applicability,
  generator = 'admin',
  label = 'Código de Descuento',
  placeholder = 'Ej: BIENVENIDO20',
  required = false,
  disabled = false,
  helperText,
  inputClassName = defaultInputClass,
  labelClassName = defaultLabelClass,
  buttonClassName = defaultButtonClass,
  resetKey,
}: Props) {
  const generateAdminMutation = useGenerateDiscountCode();
  const generateDeveloperMutation = useGenerateDeveloperDiscountCode();
  const isPending = generator === 'developer' ? generateDeveloperMutation.isPending : generateAdminMutation.isPending;

  const [hasGeneratedCode, setHasGeneratedCode] = useState(false);

  // Reiniciar el estado cuando cambia resetKey (ej. al reabrir el modal)
  /* eslint-disable react-hooks/set-state-in-effect -- resetKey is intentionally used to trigger reset on modal reopen */
  useEffect(() => {
    setHasGeneratedCode(false);
  }, [resetKey]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const handleGenerate = async () => {
    // Si ya se generó un código, no hacer nada (doble seguridad)
    if (hasGeneratedCode) return;

    try {
      const result =
        generator === 'developer'
          ? await generateDeveloperMutation.mutateAsync()
          : await generateAdminMutation.mutateAsync(applicability);
      if (result?.code) {
        onChange(result.code.toUpperCase());
        setHasGeneratedCode(true);
      }
    } catch (error) {
      console.error('Error generating discount code:', error);
    }
  };

  const isButtonDisabled = disabled || isPending || hasGeneratedCode;

  return (
    <div className="space-y-1.5">
      <label className={labelClassName}>{label}</label>
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={`${inputClassName} flex-1`}
        />
        <button
          type="button"
          onClick={() => void handleGenerate()}
          disabled={isButtonDisabled}
          className={hasGeneratedCode ? generatedButtonClass : buttonClassName}
          title={hasGeneratedCode ? 'Código ya generado' : 'Generar código automático'}
        >
          <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
          {hasGeneratedCode ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              <span className="hidden sm:inline">Código generado</span>
              <span className="sm:hidden">Generado</span>
            </>
          ) : (
            <>
              <span className="hidden sm:inline">{isPending ? 'Generando...' : 'Generar código'}</span>
              <span className="sm:hidden">{isPending ? '...' : 'Generar'}</span>
            </>
          )}
        </button>
      </div>
      {helperText ? <p className="text-[11px] text-slate-400">{helperText}</p> : null}
    </div>
  );
}
