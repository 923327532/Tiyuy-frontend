'use client';

import { FileText, Mail, Send, Smartphone } from 'lucide-react';
import { TargetSelection } from './TargetSelection';
import { NotificationSummary } from './NotificationSummary';

interface SendNotificationFormProps {
  newNotification: any;
  setNewNotification: React.Dispatch<React.SetStateAction<any>>;
  sendNotification: { mutate: (data: any) => void; isPending: boolean };
  userSearch: any;
  agentSearch: any;
  onSend: () => void;
  toggleUserSelection: (userId: number) => void;
  toggleRoleSelection: (role: string) => void;
  toggleAgencySelection: (agencyRuc: string) => void;
}

export function SendNotificationForm(p: SendNotificationFormProps) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start lg:gap-5">
      {/* Columna Izquierda: Redacción */}
      <section className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] lg:col-span-7">
        <div className="flex items-center gap-2.5 border-b border-slate-100 bg-slate-50/50 px-4 py-3.5 sm:px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-200/60">
            <FileText className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-800">Contenido del Comunicado</h2>
            <p className="text-[11px] text-slate-500">Redacta el asunto y cuerpo del mensaje para tus usuarios</p>
          </div>
        </div>

        <div className="space-y-4 p-4 sm:p-6">
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">Asunto *</label>
              <span className="text-[11px] text-slate-400">{p.newNotification.subject.length}/120</span>
            </div>
            <input
              type="text"
              maxLength={120}
              value={p.newNotification.subject}
              onChange={(e) => p.setNewNotification((prev: any) => ({ ...prev, subject: e.target.value }))}
              placeholder="Ej: Nuevas propiedades verificadas en tu zona"
              className="h-10 w-full rounded-xl border border-slate-200/90 bg-white px-3.5 text-xs text-slate-800 shadow-2xs placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 focus:outline-none"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">Mensaje *</label>
              <span className="text-[11px] text-slate-400">{p.newNotification.message.length} caracteres</span>
            </div>
            <textarea
              rows={8}
              value={p.newNotification.message}
              onChange={(e) => p.setNewNotification((prev: any) => ({ ...prev, message: e.target.value }))}
              placeholder="Escribe aquí el contenido detallado de la notificación..."
              className="w-full rounded-xl border border-slate-200/90 bg-white p-3.5 text-xs leading-relaxed text-slate-800 shadow-2xs placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 focus:outline-none"
            />
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
            <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">Canales de entrega</p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 transition hover:border-teal-300">
                <input
                  type="checkbox"
                  checked={p.newNotification.sendEmail}
                  onChange={(e) => p.setNewNotification((prev: any) => ({ ...prev, sendEmail: e.target.checked }))}
                  className="h-4 w-4 rounded border-slate-300 text-[#0f2e3a] focus:ring-teal-600"
                />
                <Mail className="h-4 w-4 text-teal-700" />
                <div>
                  <p className="font-semibold text-slate-800">Correo Electrónico</p>
                  <p className="text-[10px] text-slate-400">Envío transaccional Brevo</p>
                </div>
              </label>

              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 transition hover:border-teal-300">
                <input
                  type="checkbox"
                  checked={p.newNotification.sendInApp}
                  onChange={(e) => p.setNewNotification((prev: any) => ({ ...prev, sendInApp: e.target.checked }))}
                  className="h-4 w-4 rounded border-slate-300 text-[#0f2e3a] focus:ring-teal-600"
                />
                <Smartphone className="h-4 w-4 text-teal-700" />
                <div>
                  <p className="font-semibold text-slate-800">Notificación en App</p>
                  <p className="text-[10px] text-slate-400">Bandeja interna en tiempo real</p>
                </div>
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* Columna Derecha: Segmentación y Acción */}
      <aside className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] sm:p-5 lg:col-span-5">
        <TargetSelection
          newNotification={p.newNotification}
          setNewNotification={p.setNewNotification}
          userSearch={p.userSearch}
          agentSearch={p.agentSearch}
          toggleUserSelection={p.toggleUserSelection}
          toggleRoleSelection={p.toggleRoleSelection}
          toggleAgencySelection={p.toggleAgencySelection}
        />

        <NotificationSummary newNotification={p.newNotification} />

        <div className="border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={p.onSend}
            disabled={!p.newNotification.subject || !p.newNotification.message || p.sendNotification.isPending}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#0f2e3a] px-5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#164e63] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" />
            {p.sendNotification.isPending ? 'Enviando notificación...' : 'Enviar Notificación'}
          </button>
        </div>
      </aside>
    </div>
  );
}
