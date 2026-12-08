'use client';

import { AlertCircle, CheckCircle2, Clock, Layers, Zap } from 'lucide-react';
import { KpiCard } from '@/presentation/components/ui/Card';
import type { SupportTicketStats } from '@/core/domain/entities/Admin';

export function SupportStatsGrid({ stats, loading }: { stats?: SupportTicketStats; loading?: boolean }) {
  const kpis = [
    { id: 'open', label: 'Abiertas', value: (stats?.openTickets ?? 0).toLocaleString(), hint: 'Incidencias pendientes', icon: AlertCircle, color: 'cyan' as const },
    { id: 'progress', label: 'En Progreso', value: (stats?.inProgressTickets ?? 0).toLocaleString(), hint: 'En gestión técnica', icon: Clock, color: 'indigo' as const },
    { id: 'resolved', label: 'Resueltas', value: (stats?.resolvedTickets ?? 0).toLocaleString(), hint: 'Solucionadas', icon: CheckCircle2, color: 'emerald' as const },
    { id: 'critical', label: 'Críticas', value: (stats?.criticalTickets ?? 0).toLocaleString(), hint: 'Atención urgente', icon: Zap, color: 'slate' as const },
    { id: 'total', label: 'Total Tickets', value: (stats?.totalTickets ?? 0).toLocaleString(), hint: 'Historial registrado', icon: Layers, color: 'sage' as const },
  ];

  return (
    <section aria-label="Indicadores de soporte">
      <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-5">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return <KpiCard key={kpi.id} icon={<Icon className="h-4 w-4 sm:h-5 sm:w-5" />} value={kpi.value} label={kpi.label} hint={kpi.hint} loading={loading} color={kpi.color} index={index} />;
        })}
      </div>
    </section>
  );
}
