'use client';

import { AlertTriangle, Bell, Calendar, Eye, Trash2, Users } from 'lucide-react';
import { format } from 'date-fns';

interface HistoryCardGridProps {
  items: any[];
  getDeliveryStatus: (item: any) => { label: string; color: string; dot: string };
  getAlertTypeLabel: (type: string) => string;
  onViewDetail: (type: 'notification' | 'alert', data: any) => void;
  onRequestDelete: (target: { type: 'notification' | 'alert'; id: number | string; title?: string }) => void;
}

export function HistoryCardGrid({
  items,
  getDeliveryStatus,
  getAlertTypeLabel,
  onViewDetail,
  onRequestDelete,
}: HistoryCardGridProps) {
  return (
    <div className="grid grid-cols-1 gap-3.5 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-3">
      {items.map((item) => {
        const isAlert = item._kind === 'alert';
        const status = getDeliveryStatus(item);
        const count = isAlert ? item.targetUserCount || 0 : item.recipientCount || 1;

        return (
          <article
            key={`${item._kind}-${item.id}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_8px_-3px_rgba(15,23,42,0.05)] transition-all hover:border-teal-300/80 hover:shadow-md"
          >
            <div>
              {/* Top Badges */}
              <div className="mb-3 flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                    isAlert
                      ? 'bg-rose-50 text-rose-700 ring-1 ring-rose-200/70'
                      : 'bg-teal-50 text-teal-800 ring-1 ring-teal-200/70'
                  }`}
                >
                  {isAlert ? <AlertTriangle className="h-3 w-3" /> : <Bell className="h-3 w-3" />}
                  {isAlert ? `Alerta • ${getAlertTypeLabel(item.alertType)}` : 'Notificación'}
                </span>

                <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${status.color}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                  {status.label}
                </span>
              </div>

              {/* Título y Extracto */}
              <h3 className="line-clamp-1 text-sm font-bold text-slate-900 group-hover:text-teal-800">
                {item.title || item.subject}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                {item.message}
              </p>
            </div>

            {/* Footer */}
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
              <div className="flex flex-col gap-0.5 text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                  <Users className="h-3 w-3 text-teal-700" />
                  {count} {count === 1 ? 'destinatario' : 'destinatarios'}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
                  <Calendar className="h-3 w-3" />
                  {format(new Date(item.createdAt), 'dd MMM yyyy, HH:mm')}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onViewDetail(item._kind, item)}
                  className="inline-flex h-8 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 text-[11px] font-semibold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50/60 hover:text-teal-800"
                >
                  <Eye className="h-3.5 w-3.5" /> Ver
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onRequestDelete({ type: item._kind, id: item.id, title: item.title || item.subject });
                  }}
                  title="Eliminar"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

