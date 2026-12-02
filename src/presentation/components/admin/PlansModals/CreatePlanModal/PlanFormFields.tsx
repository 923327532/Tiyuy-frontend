'use client';

import React from 'react';
import { Plus, X } from 'lucide-react';
import type { CreatePlanFormState } from './types';

interface PlanFormFieldsProps {
  form: CreatePlanFormState;
  featureInput: string;
  onChange: (next: CreatePlanFormState) => void;
  onFeatureInputChange: (val: string) => void;
  onAddFeature: () => void;
  onRemoveFeature: (index: number) => void;
}

export const PlanFormFields: React.FC<PlanFormFieldsProps> = ({
  form,
  featureInput,
  onChange,
  onFeatureInputChange,
  onAddFeature,
  onRemoveFeature,
}) => {
  return (
    <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Código *</label>
          <input
            type="text"
            value={form.code}
            onChange={(e) => onChange({ ...form, code: e.target.value.toUpperCase() })}
            placeholder="BASIC, PREMIUM..."
            className="w-full rounded-xl border border-slate-200 px-3 py-2 font-mono text-sm uppercase text-slate-800 focus:border-[#0f2e3a] focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Nombre para Mostrar *</label>
          <input
            type="text"
            value={form.displayName}
            onChange={(e) => onChange({ ...form, displayName: e.target.value })}
            placeholder="Plan Básico"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:border-[#0f2e3a] focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-700">Descripción</label>
        <textarea
          value={form.description}
          onChange={(e) => onChange({ ...form, description: e.target.value })}
          rows={2}
          placeholder="Describe los beneficios principales del plan..."
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:border-[#0f2e3a] focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Precio (S/)</label>
          <input
            type="number"
            min={0}
            step="0.01"
            value={form.priceInPen}
            onChange={(e) => onChange({ ...form, priceInPen: Number(e.target.value) })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:border-[#0f2e3a] focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Precio (USD)</label>
          <input
            type="number"
            min={0}
            step="0.01"
            value={form.priceInUsd}
            onChange={(e) => onChange({ ...form, priceInUsd: Number(e.target.value) })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:border-[#0f2e3a] focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Duración (días)</label>
          <input
            type="number"
            min={1}
            value={form.durationDays}
            onChange={(e) => onChange({ ...form, durationDays: Number(e.target.value) })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:border-[#0f2e3a] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Límite Publicaciones</label>
          <input
            type="number"
            min={0}
            value={form.publicationsLimit}
            onChange={(e) => onChange({ ...form, publicationsLimit: Number(e.target.value) })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:border-[#0f2e3a] focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Límite Proyectos</label>
          <input
            type="number"
            min={0}
            value={form.projectsLimit}
            onChange={(e) => onChange({ ...form, projectsLimit: Number(e.target.value) })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:border-[#0f2e3a] focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Límite Fotos</label>
          <input
            type="number"
            min={0}
            value={form.photosLimit}
            onChange={(e) => onChange({ ...form, photosLimit: Number(e.target.value) })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:border-[#0f2e3a] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Ciclo de Facturación</label>
          <select
            value={form.billingCycle}
            onChange={(e) => onChange({ ...form, billingCycle: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#0f2e3a] focus:outline-none"
          >
            <option value="MONTHLY">Mensual</option>
            <option value="QUARTERLY">Trimestral</option>
            <option value="YEARLY">Anual</option>
            <option value="LIFETIME">Vitalicio</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Orden de Visualización</label>
          <input
            type="number"
            min={0}
            value={form.displayOrder}
            onChange={(e) => onChange({ ...form, displayOrder: Number(e.target.value) })}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 focus:border-[#0f2e3a] focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-4 pt-1">
        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
          <input
            type="checkbox"
            checked={form.isActive}
            onChange={(e) => onChange({ ...form, isActive: e.target.checked })}
            className="h-4 w-4 rounded border-slate-300 text-[#0f2e3a]"
          />
          <span>Plan activo</span>
        </label>
        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
          <input
            type="checkbox"
            checked={form.isFeatured}
            onChange={(e) => onChange({ ...form, isFeatured: e.target.checked })}
            className="h-4 w-4 rounded border-slate-300 text-[#0f2e3a]"
          />
          <span>Destacado</span>
        </label>
        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
          <input
            type="checkbox"
            checked={form.isPromotional}
            onChange={(e) => onChange({ ...form, isPromotional: e.target.checked })}
            className="h-4 w-4 rounded border-slate-300 text-[#0f2e3a]"
          />
          <span>Promocional</span>
        </label>
      </div>

      <div className="space-y-2 border-t border-slate-100 pt-3">
        <label className="text-xs font-semibold text-slate-700">Características incluidas</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={featureInput}
            onChange={(e) => onFeatureInputChange(e.target.value)}
            placeholder="Ej. Soporte prioritario"
            className="flex-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 focus:border-[#0f2e3a] focus:outline-none sm:text-sm"
          />
          <button
            type="button"
            onClick={onAddFeature}
            className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Agregar</span>
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {form.features.map((feat, idx) => (
            <span
              key={`${feat}-${idx}`}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700"
            >
              <span>{feat}</span>
              <button
                type="button"
                onClick={() => onRemoveFeature(idx)}
                className="text-slate-400 hover:text-red-600"
                aria-label="Eliminar característica"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};