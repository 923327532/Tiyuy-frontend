/** Configuración Chart.js de Finanzas, alineada con Campañas/Agentes. */

import type { FinanceHistoryDto } from '@/core/domain/entities/admin/finance';
import { formatCurrencyCompact, formatCurrencyExact } from '../config/finance.config';

/** Misma paleta que Campañas/Agentes. */
export const PLAN_COLORS = ['#0d9488', '#10b981', '#06b6d4', '#8b5cf6', '#64748b', '#f59e0b'];

export function getFinancePerformanceData(history?: FinanceHistoryDto | null) {
  const labels = history?.labels ?? [];
  const revenue = history?.revenue ?? [];
  const subscriptions = history?.subscriptions ?? [];

  return {
    labels,
    datasets: [
      {
        label: 'Ingresos',
        data: revenue,
        borderColor: '#0d9488',
        backgroundColor: 'rgba(13, 148, 136, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 4,
        yAxisID: 'y',
      },
      {
        label: 'Suscripciones',
        data: subscriptions,
        borderColor: '#8b5cf6',
        backgroundColor: 'transparent',
        borderDash: [5, 5],
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 4,
        yAxisID: 'y1',
      },
    ],
  };
}

function formatTooltipTitle(rawLabel: string): string {
  if (!rawLabel) return '';
  const candidate = /^\d{4}-\d{2}-\d{2}/.test(rawLabel) ? rawLabel.split('T')[0] : rawLabel;
  const parsed = new Date(candidate);
  if (!Number.isNaN(parsed.getTime()) && /\d/.test(candidate)) {
    return parsed.toLocaleDateString('es-PE', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  }
  return rawLabel;
}

export const financeChartOptions: any = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: 'index' as const, intersect: false },
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#0f2e3a',
      titleColor: '#f8fafc',
      bodyColor: '#e2e8f0',
      footerColor: '#94a3b8',
      borderColor: 'rgba(13, 148, 136, 0.35)',
      borderWidth: 1,
      cornerRadius: 10,
      padding: 12,
      titleFont: { size: 12, weight: '600' as const },
      bodyFont: { size: 11 },
      displayColors: true,
      boxWidth: 8,
      boxHeight: 8,
      boxPadding: 4,
      usePointStyle: true,
      callbacks: {
        title: (items: any[]) => formatTooltipTitle(String(items?.[0]?.label ?? '')),
        label: (context: any) => {
          const value = Number(context.parsed?.y ?? 0);
          if (context.dataset?.label === 'Suscripciones') {
            return `Suscripciones: ${value.toLocaleString('es-PE')}`;
          }
          return `Ingresos: ${formatCurrencyExact(value)}`;
        },
        labelPointStyle: () => ({ pointStyle: 'circle' as const, rotation: 0 }),
      },
    },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { color: '#64748b', font: { size: 11 }, maxTicksLimit: 8 },
    },
    y: {
      beginAtZero: true,
      grid: { color: '#f1f5f9' },
      ticks: {
        color: '#64748b',
        font: { size: 11 },
        callback: (value: any) => formatCurrencyCompact(Number(value)),
      },
    },
    y1: {
      position: 'right' as const,
      beginAtZero: true,
      grid: { drawOnChartArea: false },
      ticks: {
        color: '#64748b',
        font: { size: 11 },
        precision: 0,
        // Solo enteros: elimina 0.5, 1.5, 2.5 del eje de suscripciones.
        callback: (value: any) =>
          Number.isInteger(Number(value)) ? Number(value).toLocaleString('es-PE') : '',
      },
    },
  },
};
