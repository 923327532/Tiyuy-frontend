'use client';

import { AlertTriangle, Bell, Calendar, Megaphone, Settings, Shield, Trash2, TrendingUp, Users, X } from 'lucide-react';
import { format } from 'date-fns';

interface DetailModalProps {
  detailItem: { type: 'notification' | 'alert'; data: any } | null;
  onClose: () => void;
  onRequestDelete: (target: { type: 'notification' | 'alert'; id: number | string; title?: string }) => void;
  getDeliveryStatus: (item: any) => { label: string; color: string; dot: string };
  getChannels: (item: any) => { label: string; active: boolean }[];
  getAlertTypeLabel: (type: string) => string;
}

const alertIcons: Record<string, any> = {
  EMERGENCY: AlertTriangle,
  SYSTEM: Settings,
  ANNOUNCEMENT: Megaphone,
  MARKETING: TrendingUp,
  SECURITY: Shield,
};

export function DetailModal({ detailItem, onClose, onRequestDelete, getDeliveryStatus, getChannels, getAlertTypeLabel }: DetailModalProps) {
  if (!detailItem) return null;

  const isAlert = detailItem.type === 'alert';
  const data = detailItem.data;
  const status = getDeliveryStatus(data);
  const channels = getChannels(data);
  const Icon = isAlert ? (alertIcons[data.alertType] || AlertTriangle) : Bell;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-teal-100 bg-gradient-to-r from-teal-50 to-cyan-50/60 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className={`rounded-xl p-2 text-white ${isAlert ? 'bg-rose-600' : 'bg-[#0f2e3a]'}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-extrabold text-slate-900">
                  {isAlert ? 'Detalle de Alerta' : 'Detalle de Notificación'}
                </h3>
                <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${status.color}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                  {status.label}
                </span>
              </div>
              <p className="text-xs text-slate-500">ID #{data.id} • {isAlert ? getAlertTypeLabel(data.alertType) : 'Comunicado'}</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-white/70">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-5 text-xs">
          <div className="grid grid-cols-1 gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 sm:grid-cols-2">
            <div className="flex items-center gap-1.5 text-slate-600">
              <Calendar className="h-3.5 w-3.5 text-teal-700" />
              <span>Fecha:</span>
              <strong className="text-slate-900">{format(new Date(data.createdAt), 'dd MMM yyyy, HH:mm')}</strong>
            </div>
            <div className="flex items-center gap-1.5 text-slate-600">
              <Users className="h-3.5 w-3.5 text-teal-700" />
              <span>Alcance:</span>
              <strong className="text-slate-900">
                {isAlert ? `${data.targetUserCount || 0} usuarios` : `${data.recipientCount || 1} usuarios`}
              </strong>
            </div>
            <div className="sm:col-span-2 flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-slate-500">Canales:</span>
              {channels.map((ch, i) => (
                <span key={i} className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200/80">
                  {ch.label}
                </span>
              ))}
              {data.sendToAll && (
                <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800 ring-1 ring-teal-200/70">
                  Todos los usuarios
                </span>
              )}
            </div>
          </div>

          <div>
            <p className="mb-1 font-bold text-slate-700">Asunto</p>
            <p className="rounded-xl border border-slate-100 bg-white p-3 font-semibold text-slate-900">{data.title || data.subject}</p>
          </div>

          <div>
            <p className="mb-1 font-bold text-slate-700">Mensaje</p>
            <p className="rounded-xl border border-slate-100 bg-slate-50 p-3 leading-relaxed text-slate-700">{data.message}</p>
          </div>

          {data.roles?.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-bold text-slate-700">Roles:</span>
              {data.roles.map((r: string) => (
                <span key={r} className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 ring-1 ring-sky-200/70">
                  {r}
                </span>
              ))}
            </div>
          )}

          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-3.5 py-2 font-semibold text-slate-600 hover:bg-slate-50">
              Cerrar
            </button>
            <button
              type="button"
              onClick={() => {
                onRequestDelete({ type: isAlert ? 'alert' : 'notification', id: data.id, title: data.title || data.subject }); onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 font-semibold text-white hover:bg-rose-700"
            >
              <Trash2 className="h-3.5 w-3.5" /> Eliminar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

