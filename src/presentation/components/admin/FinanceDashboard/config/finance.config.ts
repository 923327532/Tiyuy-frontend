import { formatGlobalMoney } from '@/presentation/context/CurrencyContext';
/**
 * Finance Dashboard Configuration
 * Mirrors campaigns.config.ts structure
 */

import type { FinanceStatsDto, FinanceHistoryDto } from '@/core/domain/entities/admin/finance';

export const FINANCE_CHART_PERIODS = [
  { value: '7D', label: '7D' },
  { value: '30D', label: '30D' },
  { value: '3M', label: '3M' },
  { value: '6M', label: '6M' },
  { value: '1Y', label: '1A' },
] as const;

export type FinanceChartPeriod = (typeof FINANCE_CHART_PERIODS)[number]['value'];

export const FINANCE_KPI_CONFIG = [
  {
    id: 'total-revenue',
    label: 'Ingresos Totales',
    key: 'totalRevenue',
    format: 'currency-compact' as const,
    hint: 'Histórico acumulado',
    icon: 'DollarSign',
    color: 'emerald' as const,
    growthKey: 'revenueGrowth',
  },
  {
    id: 'monthly-revenue',
    label: 'Ingresos este mes',
    key: 'monthlyRevenue',
    format: 'currency-compact' as const,
    hint: 'Mes actual',
    icon: 'TrendingUp',
    color: 'cyan' as const,
    growthKey: 'monthlyGrowth',
  },
  {
    id: 'active-subscriptions',
    label: 'Suscripciones Activas',
    key: 'activeSubscriptions',
    format: 'number' as const,
    hint: 'Planes activos',
    icon: 'Users',
    color: 'indigo' as const,
    growthKey: 'subscriptionsGrowth',
  },
  {
    id: 'commissions',
    label: 'Comisiones Generadas',
    key: 'totalCommissions',
    format: 'currency-compact' as const,
    hint: '10% sobre ingresos',
    icon: 'Percent',
    color: 'sage' as const,
    growthKey: 'commissionsGrowth',
  },
  {
    id: 'pending-payments',
    label: 'Pendientes de Cobro',
    key: 'pendingPayments',
    format: 'number' as const,
    hint: 'Requieren gestión',
    icon: 'Clock',
    color: 'slate' as const,
    growthKey: 'pendingGrowth',
  },
  {
    id: 'failed-payments',
    label: 'Pagos Fallidos',
    key: 'failedPayments',
    format: 'number' as const,
    hint: 'Atención inmediata',
    icon: 'AlertCircle',
    color: 'emerald' as const,
    growthKey: 'failedGrowth',
  },
] as const;

export const QUICK_SUMMARY_CONFIG = [
  { id: 'total-transactions', label: 'Total Transacciones', key: 'totalTransactions', format: 'number', badge: '01' },
  { id: 'avg-transaction', label: 'Valor Promedio', key: 'averageTransactionValue', format: 'currency', badge: '02' },
  { id: 'refunds', label: 'Reembolsos', key: 'refundsTotal', format: 'currency', badge: '03', color: 'rose' },
  { id: 'total-subscriptions', label: 'Total Suscripciones', key: 'totalSubscriptions', format: 'number', badge: '04' },
] as const;

export const TRANSACTION_STATUS_OPTIONS = [
  { value: '', label: 'Todos los estados' },
  { value: 'COMPLETED', label: 'Completado' },
  { value: 'PENDING', label: 'Pendiente' },
  { value: 'FAILED', label: 'Fallido' },
] as const;

export function getFinanceHistorySummary(history: FinanceHistoryDto | undefined) {
  if (!history?.summary) {
    return {
      revenueGrowth: 0,
      monthlyGrowth: 0,
      subscriptionsGrowth: 0,
      commissionsGrowth: 0,
      pendingGrowth: 0,
      failedGrowth: 0,
    };
  }
  return {
    revenueGrowth: history.summary.revenueGrowth ?? 0,
    monthlyGrowth: history.summary.revenueGrowth ?? 0,
    subscriptionsGrowth: history.summary.subscriptionsGrowth ?? 0,
    commissionsGrowth: history.summary.revenueGrowth ?? 0,
    pendingGrowth: 0,
    failedGrowth: 0,
  };
}

export function formatCurrencyCompact(amount: number, baseCurrency: 'PEN' | 'USD' = 'PEN'): string {
  return formatGlobalMoney(amount, baseCurrency, { compact: true });
}

export function formatCurrencyExact(value: number): string {
  return `S/ ${value.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatNumber(value: number): string {
  return value.toLocaleString('es-PE');
}