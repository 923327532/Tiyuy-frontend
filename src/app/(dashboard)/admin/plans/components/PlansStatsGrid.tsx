'use client';

import { CreditCard, DollarSign, RefreshCw, TrendingUp } from 'lucide-react';
import { KpiCard } from '@/presentation/components/ui/Card';
import type { FinanceStatsDto } from '@/core/domain/entities/Admin';

interface PlansStatsGridProps {
  stats: FinanceStatsDto;
  loading?: boolean;
}

export function PlansStatsGrid({ stats, loading = false }: PlansStatsGridProps) {
  const kpis = [
    {
      id: 'revenue',
      label: 'Ingresos',
      value: `S/ ${(stats.totalRevenue ?? 0).toLocaleString()}`,
      hint: `+S/ ${(stats.revenueToday ?? 0).toLocaleString()} hoy`,
      icon: DollarSign,
      color: 'emerald' as const,
    },
    {
      id: 'subscriptions',
      label: 'Suscripciones',
      value: String(stats.totalSubscriptions ?? 0),
      hint: `${stats.activeSubscriptions ?? 0} activas`,
      icon: CreditCard,
      color: 'cyan' as const,
    },
    {
      id: 'transactions',
      label: 'Transacciones',
      value: String(stats.totalTransactions ?? 0),
      hint: `${stats.transactionsToday ?? 0} hoy`,
      icon: TrendingUp,
      color: 'indigo' as const,
    },
    {
      id: 'average',
      label: 'Promedio',
      value: `S/ ${(stats.averageTransactionValue ?? 0).toLocaleString()}`,
      hint: `S/ ${(stats.refundsTotal ?? 0).toLocaleString()} reembolsos`,
      icon: RefreshCw,
      color: 'sage' as const,
    },
  ];

  return (
    <section aria-label="Indicadores de monetización">
      <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:gap-4 xl:grid-cols-4">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <KpiCard
              key={kpi.id}
              icon={<Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />}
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
  );
}