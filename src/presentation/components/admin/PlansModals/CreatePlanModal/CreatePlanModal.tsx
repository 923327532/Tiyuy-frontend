'use client';

import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Modal } from '@/presentation/components/ui/Modal';
import { Button } from '@/presentation/components/ui/Button';
import { INITIAL_PLAN_FORM, type CreatePlanFormState } from './types';
import { PlanFormFields } from './PlanFormFields';

interface CreatePlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (plan: unknown) => void;
  isPending: boolean;
}

export const CreatePlanModal: React.FC<CreatePlanModalProps> = ({
  isOpen,
  onClose,
  onCreate,
  isPending,
}) => {
  const [form, setForm] = useState<CreatePlanFormState>(INITIAL_PLAN_FORM);
  const [featureInput, setFeatureInput] = useState('');

  const handleAddFeature = () => {
    const trimmed = featureInput.trim();
    if (!trimmed) return;
    setForm((prev) => ({ ...prev, features: [...prev.features, trimmed] }));
    setFeatureInput('');
  };

  const handleRemoveFeature = (index: number) => {
    setForm((prev) => ({ ...prev, features: prev.features.filter((_, i) => i !== index) }));
  };

  const handleSubmit = () => {
    onCreate({
      ...form,
      priceInPen: Number(form.priceInPen),
      priceInUsd: Number(form.priceInUsd),
      durationDays: Number(form.durationDays),
      publicationsLimit: Number(form.publicationsLimit),
      projectsLimit: Number(form.projectsLimit),
      photosLimit: Number(form.photosLimit),
      displayOrder: Number(form.displayOrder),
      priceQuarterly: form.isPromotional ? 0 : null,
      priceYearly: form.isPromotional ? 0 : null,
      billingCycle: form.isPromotional ? 'MONTHLY' : form.billingCycle,
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex shrink-0 items-center justify-between border-b border-slate-100 bg-gradient-to-r from-[#F8FAFC] via-[#F0F7FA] to-[#EDF5F5] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-100 bg-white text-teal-700 shadow-2xs">
              <Plus className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800 sm:text-lg">Crear Nuevo Plan</h3>
              <p className="text-xs text-slate-500">
                Complete los datos del nuevo plan de suscripción
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-white/80 hover:text-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <PlanFormFields
          form={form}
          featureInput={featureInput}
          onChange={setForm}
          onFeatureInputChange={setFeatureInput}
          onAddFeature={handleAddFeature}
          onRemoveFeature={handleRemoveFeature}
        />

        <div className="flex shrink-0 items-center justify-end gap-2.5 border-t border-slate-100 bg-slate-50/60 px-5 py-3.5">
          <Button type="button" variant="outline" onClick={onClose} disabled={isPending}>
            Cancelar
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={isPending}
            className="bg-[#0f2e3a] text-white hover:bg-[#164453]"
          >
            {isPending ? 'Guardando...' : 'Crear Plan'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};