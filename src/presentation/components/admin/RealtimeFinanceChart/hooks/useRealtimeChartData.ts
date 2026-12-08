import { useMemo } from 'react';
import {
  type FilterConfig,
  type FilterKey,
  type KpiCardItem,
  formatCurrency,
  formatNumber,
  formatGrowth,
} from '../types';
import { buildChartOptions } from './chartOptions';

interface FinanceHistoryPayload {
  labels?: string[];
  revenue?: number[];
  subscriptions?: number[];
  transactions?: number[];
  summary?: {
    totalRevenue: number;
    revenueGrowth: number;
    totalSubscriptions: number;
    subscriptionsGrowth: number;
    totalTransactions: number;
    transactionsGrowth: number;
  };
}

function getSeriesForFilter(history: FinanceHistoryPayload, activeFilter: FilterKey) {
  switch (activeFilter) {
    case 'revenue':
      return { data: history.revenue ?? [], label: 'Ingresos (S/)' };
    case 'subscriptions':
      return { data: history.subscriptions ?? [], label: 'Suscripciones' };
    case 'transactions':
      return { data: history.transactions ?? [], label: 'Transacciones' };
    case 'conversion': {
      const labels = history.labels ?? [];
      const data = labels.map((_, i) => {
        const txns = history.transactions?.[i] || 0;
        const subs = history.subscriptions?.[i] || 0;
        return txns > 0 ? Math.round((subs / txns) * 100 * 10) / 10 : 0;
      });
      return { data, label: 'Tasa de Conversión (%)' };
    }
    default:
      return { data: history.revenue ?? [], label: 'Ingresos (S/)' };
  }
}

function buildKpiCards(
  history: FinanceHistoryPayload | undefined,
  activeFilter: FilterKey
): KpiCardItem[] {
  const summary = history?.summary;
  if (!summary) {
    return [
      { label: 'Total', value: '—', growth: '—' },
      { label: 'Hoy', value: '—', growth: '—' },
      { label: 'Crecimiento', value: '—', growth: '—' },
    ];
  }

  switch (activeFilter) {
    case 'revenue': {
      const lastRev = history?.revenue?.[history.revenue.length - 1];
      return [
        {
          label: 'Total Ingresos',
          value: formatCurrency(summary.totalRevenue),
          growth: formatGrowth(summary.revenueGrowth),
        },
        { label: 'Hoy', value: lastRev ? formatCurrency(lastRev) : 'S/ 0.00', growth: '—' },
        {
          label: 'Crecimiento',
          value: formatGrowth(summary.revenueGrowth),
          growth: summary.revenueGrowth >= 0 ? '↑' : '↓',
        },
      ];
    }
    case 'subscriptions': {
      const lastSub = history?.subscriptions?.[history.subscriptions.length - 1];
      return [
        {
          label: 'Total Suscripciones',
          value: formatNumber(summary.totalSubscriptions),
          growth: formatGrowth(summary.subscriptionsGrowth),
        },
        { label: 'Hoy', value: lastSub ? formatNumber(lastSub) : '0', growth: '—' },
        {
          label: 'Crecimiento',
          value: formatGrowth(summary.subscriptionsGrowth),
          growth: summary.subscriptionsGrowth >= 0 ? '↑' : '↓',
        },
      ];
    }
    case 'transactions': {
      const lastTx = history?.transactions?.[history.transactions.length - 1];
      return [
        {
          label: 'Total Transacciones',
          value: formatNumber(summary.totalTransactions),
          growth: formatGrowth(summary.transactionsGrowth),
        },
        { label: 'Hoy', value: lastTx ? formatNumber(lastTx) : '0', growth: '—' },
        {
          label: 'Crecimiento',
          value: formatGrowth(summary.transactionsGrowth),
          growth: summary.transactionsGrowth >= 0 ? '↑' : '↓',
        },
      ];
    }
    case 'conversion': {
      const lastTx = history?.transactions?.[history.transactions.length - 1] ?? 0;
      const lastSub = history?.subscriptions?.[history.subscriptions.length - 1] ?? 0;
      const rate = lastTx > 0 ? ((lastSub / lastTx) * 100).toFixed(1) : '0.0';
      return [
        { label: 'Tasa de Conversión', value: `${rate}%`, growth: '—' },
        {
          label: 'Suscripciones',
          value: formatNumber(summary.totalSubscriptions),
          growth: formatGrowth(summary.subscriptionsGrowth),
        },
        {
          label: 'Transacciones',
          value: formatNumber(summary.totalTransactions),
          growth: formatGrowth(summary.transactionsGrowth),
        },
      ];
    }
    default:
      return [
        { label: 'Total', value: '—', growth: '—' },
        { label: 'Hoy', value: '—', growth: '—' },
        { label: 'Crecimiento', value: '—', growth: '—' },
      ];
  }
}

export function useRealtimeChartData(
  history: FinanceHistoryPayload | undefined,
  activeFilter: FilterKey,
  activeConfig: FilterConfig
) {
  const chartData = useMemo(() => {
    const baseDataset = {
      label: activeConfig.label,
      data: [] as number[],
      borderColor: activeConfig.color,
      backgroundColor: activeConfig.gradientFrom,
      fill: true,
      tension: 0.22,
      pointRadius: 2.5,
      pointHoverRadius: 6,
      pointBackgroundColor: activeConfig.color,
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: activeConfig.color,
      pointHoverBorderWidth: 3,
      borderWidth: 2,
    };

    if (!history?.labels || history.labels.length === 0) {
      return { labels: [], datasets: [baseDataset] };
    }

    const { data, label } = getSeriesForFilter(history, activeFilter);

    return {
      labels: history.labels,
      datasets: [
        {
          ...baseDataset,
          label,
          data,
          backgroundColor: (ctx: any) => {
            if (!ctx.chart?.chartArea) return activeConfig.gradientFrom;
            const gradient = ctx.chart.ctx.createLinearGradient(
              0,
              ctx.chart.chartArea.top,
              0,
              ctx.chart.chartArea.bottom
            );
            gradient.addColorStop(0, activeConfig.gradientFrom);
            gradient.addColorStop(1, activeConfig.gradientTo);
            return gradient;
          },
        },
      ],
    };
  }, [history, activeFilter, activeConfig]);

  const options = useMemo(() => buildChartOptions(activeFilter), [activeFilter]);
  const kpiCards = useMemo(() => buildKpiCards(history, activeFilter), [history, activeFilter]);

  return { chartData, options, kpiCards };
}