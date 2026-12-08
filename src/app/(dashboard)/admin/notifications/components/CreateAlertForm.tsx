'use client';

import { AlertTriangle, BellRing, Calendar, Clock, Loader2, Mail, Megaphone, Settings, Shield, Smartphone, TrendingUp } from 'lucide-react';

interface CreateAlertFormProps {
  newAlert: any;
  setNewAlert: React.Dispatch<React.SetStateAction<any>>;
  createAdminAlert: { mutate: (data: any) => void; isPending: boolean };
  onSend: () => void;
}

const ALERT_TYPES = [
  { id: 'EMERGENCY', label: 'Emergencia', active: 'bg-rose-50 text-rose-700 ring-1 ring-rose-300', Icon: AlertTriangle },
  { id: 'SYSTEM', label: 'Sistema', active: 'bg-sky-50 text-sky-700 ring-1 ring-sky-300', Icon: Settings },
  { id: 'ANNOUNCEMENT', label: 'Anuncio', active: 'bg-teal-50 text-teal-800 ring-1 ring-teal-300', Icon: Megaphone },
  { id: 'MARKETING', label: 'Marketing', active: 'bg-cyan-50 text-cyan-700 ring-1 ring-cyan-300', Icon: TrendingUp },
  { id: 'SECURITY', label: 'Seguridad', active: 'bg-amber-50 text-amber-700 ring-1 ring-amber-300', Icon: Shield },
];

export function CreateAlertForm({ newAlert, setNewAlert, createAdminAlert, onSend }: CreateAlertFormProps) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start lg:gap-5">
      {/* Columna Izquierda: Contenido */}
      <section className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] lg:col-span-7">
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/50 px-4 py-3.5 sm:px-6">
          <div>
            <h2 className="text-sm font-bold text-slate-800">Contenido de la Alerta</h2>
            <p className="text-[11px] text-slate-500">Define la categoría, título y mensaje prioritario</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-[10px] font-semibold text-rose-700 ring-1 ring-rose-200/70">
            <AlertTriangle className="h-3 w-3" /> Prioritario
          </span>
        </div>

        <div className="space-y-4 p-4 sm:p-6">
          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-700">Categoría de Alerta</label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {ALERT_TYPES.map(({ id, label, active, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setNewAlert((prev: any) => ({ ...prev, alertType: id }))}
                  className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-all ${
                    newAlert.alertType === id
                      ? `${active} shadow-2xs`
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">Asunto *</label>
            <input
              type="text"
              value={newAlert.subject}
              onChange={(e) => setNewAlert((prev: any) => ({ ...prev, subject: e.target.value }))}
              placeholder="Ej: Mantenimiento programado del sistema"
              className="h-10 w-full rounded-xl border border-slate-200/90 bg-white px-3.5 text-xs text-slate-800 shadow-2xs placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">Mensaje *</label>
            <textarea
              rows={6}
              value={newAlert.message}
              onChange={(e) => setNewAlert((prev: any) => ({ ...prev, message: e.target.value }))}
              placeholder="Describe los detalles de la alerta o comunicado..."
              className="w-full rounded-xl border border-slate-200/90 bg-white p-3.5 text-xs leading-relaxed text-slate-800 shadow-2xs placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Columna Derecha: Canales, Programación y Envío */}
      <aside className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] sm:p-5 lg:col-span-5">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">Canales de Difusión</p>
          <div className="space-y-2">
            {[
              { key: 'sendInApp', label: 'Notificación In-App', sub: 'Banner y campana interna', Icon: Smartphone, color: 'text-teal-700' },
              { key: 'sendEmail', label: 'Correo Electrónico', sub: 'Envío masivo vía Brevo', Icon: Mail, color: 'text-sky-600' },
              { key: 'sendPush', label: 'Notificación Push', sub: 'Alerta directa al navegador/móvil', Icon: BellRing, color: 'text-amber-600' },
            ].map(({ key, label, sub, Icon, color }) => (
              <label key={key} className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/50 px-3.5 py-2.5 transition hover:bg-white">
                <div className="flex items-center gap-2.5">
                  <Icon className={`h-4 w-4 ${color}`} />
                  <div>
                    <p className="text-xs font-semibold text-slate-800">{label}</p>
                    <p className="text-[10px] text-slate-400">{sub}</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={newAlert[key]}
                  onChange={(e) => setNewAlert((prev: any) => ({ ...prev, [key]: e.target.checked }))}
                  className="h-4 w-4 rounded border-slate-300 text-[#0f2e3a]"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
          <label className="flex cursor-pointer items-center justify-between text-xs font-semibold text-slate-700">
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-teal-700" /> Programar envío
            </span>
            <input
              type="checkbox"
              checked={!!newAlert.scheduledFor}
              onChange={(e) => {
                if (e.target.checked) {
                  const d = new Date(Date.now() + 60 * 60 * 1000 - new Date().getTimezoneOffset() * 60000); const oneHour = d.toISOString().slice(0, 16);
                  setNewAlert((prev: any) => ({ ...prev, scheduledFor: oneHour, status: 'SCHEDULED' }));
                } else {
                  setNewAlert((prev: any) => ({ ...prev, scheduledFor: undefined, status: 'SENDING' }));
                }
              }}
              className="h-4 w-4 rounded border-slate-300 text-[#0f2e3a]"
            />
          </label>

          {newAlert.scheduledFor && (
            <div className="mt-3">
              <label className="mb-1 block text-[11px] text-slate-500">Fecha y hora programada</label>
              <input
                type="datetime-local"
                value={newAlert.scheduledFor}
                min={new Date().toISOString().slice(0, 16)}
                onChange={(e) => setNewAlert((prev: any) => ({ ...prev, scheduledFor: e.target.value.length === 16 ? `${e.target.value}:00` : e.target.value }))}
                className="h-9 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-700 focus:border-teal-600 focus:outline-none"
              />
            </div>
          )}
        </div>

        <div className="border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={onSend}
            disabled={createAdminAlert.isPending}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 text-xs font-semibold text-white shadow-sm transition hover:bg-rose-700 disabled:opacity-50"
          >
            {createAdminAlert.isPending ? (
              <><Loader2 className="h-3.5 w-3.5 animate-spin" /> {newAlert.scheduledFor ? 'Programando...' : 'Enviando...'}</>
            ) : newAlert.scheduledFor ? (
              <><Clock className="h-3.5 w-3.5" /> Programar Alerta</>
            ) : (
              <><AlertTriangle className="h-3.5 w-3.5" /> Emitir Alerta Ahora</>
            )}
          </button>
        </div>
      </aside>
    </div>
  );
}

