'use client';

import { useEffect, useState } from 'react';
import { AlertTriangle, Bell, CalendarDays, Clock, RefreshCw, Send, Users } from 'lucide-react';
import { KpiCard } from '@/presentation/components/ui/Card';
import { formatShortDate } from '@/presentation/components/admin/users/utils/users.utils';

interface NotificationsHeaderProps {
  notificationHistoryAll: { content: any[]; totalElements: number } | null;
  adminAlerts: { content: any[]; totalElements: number } | null;
  loading: boolean;
  onRefresh: () => void;
}

export function NotificationsHeader({
  notificationHistoryAll,
  adminAlerts,
  loading,
  onRefresh,
}: NotificationsHeaderProps) {
  const [dateLabel, setDateLabel] = useState('');
  useEffect(() => {
    const id = window.setTimeout(() => setDateLabel(formatShortDate()), 0);
    return () => window.clearTimeout(id);
  }, []);

  const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const recentNotifs =
    notificationHistoryAll?.content?.filter((n: any) => new Date(n.createdAt).getTime() > sevenDaysAgo).length || 0;
  const recentAlerts =
    adminAlerts?.content?.filter((a: any) => new Date(a.createdAt).getTime() > sevenDaysAgo).length || 0;

  const totalRecipients =
    (notificationHistoryAll?.content?.reduce((acc: number, n: any) => acc + (n.recipientCount || 1), 0) || 0) +
    (adminAlerts?.content?.reduce((acc: number, a: any) => acc + (a.targetUserCount || 0), 0) || 0);

  const kpis = [
    { id: 'notifs', label: 'Total Notificaciones', value: (notificationHistoryAll?.totalElements || 0).toLocaleString(), hint: 'Notificaciones enviadas', icon: Bell, color: 'cyan' as const },
    { id: 'alerts', label: 'Total Alertas', value: (adminAlerts?.totalElements || 0).toLocaleString(), hint: 'Alertas generadas', icon: AlertTriangle, color: 'indigo' as const },
    { id: 'recent', label: 'Últimos 7 Días', value: (recentNotifs + recentAlerts).toLocaleString(), hint: 'Actividad reciente', icon: Clock, color: 'emerald' as const },
    { id: 'users', label: 'Total Destinatarios', value: totalRecipients.toLocaleString(), hint: 'Usuarios alcanzados', icon: Users, color: 'sage' as const },
  ];

  return (
    <div className="space-y-4">
      <header className="relative isolate w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-r from-[#F8FAFC] via-[#F0F7FA] to-[#EDF5F5] px-5 py-4 sm:px-7 sm:py-5">
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full bg-cyan-200/30 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 right-1/3 h-40 w-40 rounded-full bg-emerald-200/20 blur-3xl" />
        <div className="relative flex min-w-0 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-200/70 bg-white/70 px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-teal-600" />
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-teal-800">Administración TIYUY</span>
              {dateLabel && (
                <span className="flex items-center gap-1 border-l border-slate-200 pl-2 text-[10px] font-medium text-slate-500">
                  <CalendarDays className="h-3 w-3 text-teal-700" />
                  <time>{dateLabel}</time>
                </span>
              )}
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800 sm:text-2xl">
              Centro de Notificaciones<span className="text-teal-700">.</span>
            </h1>
            <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-500">
              Gestión centralizada de comunicados masivos, alertas del sistema y auditoría de envíos multicanal.
            </p>
          </div>

          <div className="relative flex shrink-0 flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 rounded-lg border border-slate-200/80 bg-white/80 px-3 py-2 shadow-sm shadow-slate-200/30">
              <span className="h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-emerald-100" />
              <div>
                <p className="text-[11px] font-semibold text-slate-700">Servicio activo</p>
                <p className="text-[10px] text-slate-400">Brevo Email & Push Web</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-teal-700 ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'Sincronizando...' : 'Refrescar Datos'}</span>
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f2e3a] px-3.5 py-2 text-xs font-medium text-white shadow-sm">
              <Send className="h-3.5 w-3.5" />
              <span>Notificaciones</span>
            </span>
          </div>
        </div>
      </header>

      <section aria-label="Indicadores de notificaciones">
        <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
          {kpis.map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <KpiCard
                key={kpi.id}
                icon={<Icon className="h-4 w-4 sm:h-5 sm:w-5" />}
                value={kpi.value}
                label={kpi.label}
                hint={kpi.hint}
                loading={loading}
                color={kpi.color}
                index={index}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}
