'use client';

import type { SubscriptionPlan } from '@/core/domain/entities/Admin';

interface DeletePlanModalProps {
  isOpen: boolean;
  plan: SubscriptionPlan | null;
  isPending: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DeletePlanModal({
  isOpen,
  plan,
  isPending,
  onCancel,
  onConfirm,
}: DeletePlanModalProps) {
  if (!isOpen || !plan) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h3 className="mb-2 text-xl font-bold text-gray-900">Eliminar Plan</h3>
        <p className="mb-6 text-sm text-gray-500">
          ¿Estás seguro de eliminar el plan{' '}
          <span className="font-semibold text-gray-700">&ldquo;{plan.displayName}&rdquo;</span>?
          Esta acción no se puede deshacer y podría afectar suscripciones existentes.
        </p>
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isPending}
            className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-200 disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isPending}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-50"
          >
            {isPending ? 'Eliminando...' : 'Sí, eliminar'}
          </button>
        </div>
      </div>
    </div>
  );
}