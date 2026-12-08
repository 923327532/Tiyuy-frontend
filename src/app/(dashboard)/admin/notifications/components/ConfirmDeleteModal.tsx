'use client';

import { AlertTriangle, Trash2, X } from 'lucide-react';

interface ConfirmDeleteModalProps {
  target: { type: 'notification' | 'alert'; id: number | string; title?: string } | null;
  onClose: () => void;
  onConfirm: () => void;
}

export function ConfirmDeleteModal({ target, onClose, onConfirm }: ConfirmDeleteModalProps) {
  if (!target) return null;

  const isAlert = target.type === 'alert';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-slate-100 px-5 pt-5 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600 ring-1 ring-rose-200/70">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Eliminar {isAlert ? 'alerta' : 'notificación'}
              </h3>
              <p className="text-[11px] text-slate-500">Esta acción no se puede deshacer</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3 px-5 py-4 text-xs">
          <p className="leading-relaxed text-slate-600">
            ¿Estás seguro de que deseas eliminar permanentemente esta {isAlert ? 'alerta' : 'notificación'} del historial?
          </p>
          {target.title && (
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Asunto</p>
              <p className="mt-0.5 line-clamp-2 font-semibold text-slate-800">{target.title}</p>
            </div>
          )}
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50/50 px-5 py-3.5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-4 text-xs font-semibold text-white shadow-xs transition hover:bg-rose-700"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Sí, eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
