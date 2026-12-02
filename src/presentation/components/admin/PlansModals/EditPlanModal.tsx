'use client';

import React from 'react';
import { Modal } from '@/presentation/components/ui/Modal';
import { Button } from '@/presentation/components/ui/Button';
import type { SubscriptionPlan } from '@/core/domain/entities/Admin';
import { Settings, X } from 'lucide-react';

interface EditPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan: SubscriptionPlan;
  editForm: Partial<SubscriptionPlan>;
  setEditForm: (form: Partial<SubscriptionPlan>) => void;
  onSave: () => void;
  isPending: boolean;
}

export const EditPlanModal: React.FC<EditPlanModalProps> = ({
  isOpen,
  onClose,
  selectedPlan,
  editForm,
  setEditForm,
  onSave,
  isPending,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex shrink-0 items-center justify-between border-b border-slate-100 bg-gradient-to-r from-[#F8FAFC] via-[#F0F7FA] to-[#EDF5F5] px-5 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-100 bg-white text-teal-700 shadow-2xs">
              <Settings className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-bold tracking-tight text-slate-800 sm:text-lg">
                Configurar Plan
              </h3>
              <p className="truncate text-xs text-slate-500">
                {selectedPlan.displayName} ({selectedPlan.name})
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-white/80 hover:text-slate-800"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          <div className="space-y-1.5">
            <label className="block text-left text-xs font-semibold text-slate-700">
              Nombre para Mostrar
            </label>
            <input
              type="text"
              value={editForm.displayName || ''}
              onChange={(e) => setEditForm({ ...editForm, displayName: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 transition-colors focus:border-[#0f2e3a] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-left text-xs font-semibold text-slate-700">
              Descripción del Plan
            </label>
            <textarea
              value={editForm.description || ''}
              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              rows={3}
              className="min-h-[82px] w-full resize-y rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 transition-colors focus:border-[#0f2e3a] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="block text-left text-xs font-semibold text-slate-700">
                Precio (S/)
              </label>
              <input
                type="number"
                value={editForm.priceInPen ?? ''}
                onChange={(e) =>
                  setEditForm({
                    ...editForm,
                    priceInPen: e.target.value === '' ? undefined : parseFloat(e.target.value),
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-900 tabular-nums transition-colors focus:border-[#0f2e3a] focus:outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-left text-xs font-semibold text-slate-700">
                Precio ($)
              </label>
              <input
                type="number"
                value={editForm.priceInUsd ?? ''}
                onChange={(e) =>
                  setEditForm({
                    ...editForm,
                    priceInUsd: e.target.value === '' ? undefined : parseFloat(e.target.value),
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold text-slate-900 tabular-nums transition-colors focus:border-[#0f2e3a] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="block text-left text-xs font-semibold text-slate-700">
                Duración (días)
              </label>
              <input
                type="number"
                value={editForm.durationDays ?? ''}
                onChange={(e) =>
                  setEditForm({
                    ...editForm,
                    durationDays: e.target.value === '' ? undefined : parseInt(e.target.value, 10),
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-800 tabular-nums transition-colors focus:border-[#0f2e3a] focus:outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-left text-xs font-semibold text-slate-700">
                Publicaciones
              </label>
              <input
                type="number"
                value={editForm.publicationsLimit ?? ''}
                onChange={(e) =>
                  setEditForm({
                    ...editForm,
                    publicationsLimit:
                      e.target.value === '' ? undefined : parseInt(e.target.value, 10),
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-800 tabular-nums transition-colors focus:border-[#0f2e3a] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="block text-left text-xs font-semibold text-slate-700">
                Proyectos
              </label>
              <input
                type="number"
                value={editForm.projectsLimit ?? ''}
                onChange={(e) =>
                  setEditForm({
                    ...editForm,
                    projectsLimit:
                      e.target.value === '' ? undefined : parseInt(e.target.value, 10),
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-800 tabular-nums transition-colors focus:border-[#0f2e3a] focus:outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-left text-xs font-semibold text-slate-700">
                Límite Fotos
              </label>
              <input
                type="number"
                value={editForm.photosLimit ?? ''}
                onChange={(e) =>
                  setEditForm({
                    ...editForm,
                    photosLimit:
                      e.target.value === '' ? undefined : parseInt(e.target.value, 10),
                  })
                }
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-800 tabular-nums transition-colors focus:border-[#0f2e3a] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-2.5 border-t border-slate-100 bg-slate-50/60 px-5 py-3.5">
          <Button type="button" variant="outline" onClick={onClose} disabled={isPending}>
            Cancelar
          </Button>
          <Button
            type="button"
            onClick={onSave}
            disabled={isPending}
            className="bg-[#0f2e3a] text-white hover:bg-[#164453]"
          >
            {isPending ? 'Guardando...' : 'Guardar Cambios'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
