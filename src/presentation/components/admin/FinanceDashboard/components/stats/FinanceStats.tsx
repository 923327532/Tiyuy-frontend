'use client';


import { useCurrency } from '@/presentation/context/CurrencyContext';
import { AlertCircle, Clock, DollarSign, Percent, TrendingUp, Users } from 'lucide-react';
import { KpiCard } from '@/presentation/components/ui/Card';
import {
  formatCurrencyCompact,
  formatNumber,
} from '../../config/finance.config';

interface FinancePageStats {
  totalRevenue: number;
  monthlyRevenue: number;
  activeSubscriptions: number;
  totalCommissions: number;
  pendingPayments: number;
  failedPayments: number;
}

interface Props {
  stats?: FinancePageStats | null;
  loading?: boolean;
  onSelectStatus?: (status: string) => void;
  onShowAll?: () => void;
}

export function FinanceStats({ stats, loading, onSelectStatus, onShowAll }: Props) {
  useCurrency();
  const totalRevenue = stats?.totalRevenue ?? 0;
  const monthlyRevenue = stats?.monthlyRevenue ?? 0;
  const activeSubscriptions = stats?.activeSubscriptions ?? 0;
  const totalCommissions = stats?.totalCommissions ?? 0;
  const pendingPayments = stats?.pendingPayments ?? 0;
  const failedPayments = stats?.failedPayments ?? 0;

  const kpis = [
    {
      id: 'total-revenue',
      label: 'Ingresos Totales',
      value: formatCurrencyCompact(totalRevenue),
      hint: 'Histórico acumulado',
      onClick: onShowAll,
      icon: DollarSign,
      color: 'emerald' as const,
    },
    {
      id: 'monthly-revenue',
      label: 'Ingresos este mes',
      value: formatCurrencyCompact(monthlyRevenue),
      hint: 'Mes actual',
      icon: TrendingUp,
      color: 'cyan' as const,
    },
    {
      id: 'active-subscriptions',
      label: 'Suscripciones Activas',
      value: formatNumber(activeSubscriptions),
      hint: 'Planes activos',
      icon: Users,
      color: 'indigo' as const,
    },
    {
      id: 'commissions',
      label: 'Comisiones Generadas',
      value: formatCurrencyCompact(totalCommissions),
      hint: '10% sobre ingresos',
      icon: Percent,
      color: 'sage' as const,
    },
    {
      id: 'pending-payments',
      label: 'Pendientes de Cobro',
      value: formatNumber(pendingPayments),
      hint: 'Requieren gestión',
      onClick: onSelectStatus ? () => onSelectStatus('PENDING') : undefined,
      icon: Clock,
      color: 'slate' as const,
    },
    {
      id: 'failed-payments',
      label: 'Pagos Fallidos',
      value: formatNumber(failedPayments),
      hint: 'Atención inmediata',
      onClick: onSelectStatus ? () => onSelectStatus('FAILED') : undefined,
      icon: AlertCircle,
      color: 'emerald' as const,
    },
  ];

  return (
    <section aria-label="Indicadores financieros">
      <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <KpiCard
              key={kpi.id}
              icon={<Icon className="h-5 w-5" aria-hidden="true" />}
              value={kpi.value}
              label={kpi.label}
              hint={kpi.hint}
              onClick={'onClick' in kpi ? kpi.onClick : undefined}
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
