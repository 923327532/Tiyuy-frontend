export type FilterKey = 'revenue' | 'subscriptions' | 'transactions' | 'conversion';

export interface FilterConfig {
  key: FilterKey;
  label: string;
  color: string;
  gradientFrom: string;
  gradientTo: string;
  cardBg: string;
  cardBorder: string;
  cardText: string;
  spinnerTrack: string;
  spinnerTop: string;
}

export interface PeriodOption {
  key: string;
  label: string;
}

export interface KpiCardItem {
  label: string;
  value: string;
  growth: string;
}

export const FILTERS: FilterConfig[] = [
  {
    key: 'revenue',
    label: 'Ingresos',
    color: '#5dae4c',
    gradientFrom: 'rgba(93, 174, 76, 0.25)',
    gradientTo: 'rgba(93, 174, 76, 0.01)',
    cardBg: 'bg-emerald-50/70',
    cardBorder: 'border-emerald-100',
    cardText: 'text-emerald-700',
    spinnerTrack: 'border-emerald-100',
    spinnerTop: 'border-t-[#5dae4c]',
  },
  {
    key: 'subscriptions',
    label: 'Suscripciones',
    color: '#3b82f6',
    gradientFrom: 'rgba(59, 130, 246, 0.25)',
    gradientTo: 'rgba(59, 130, 246, 0.01)',
    cardBg: 'bg-blue-50/70',
    cardBorder: 'border-blue-100',
    cardText: 'text-blue-700',
    spinnerTrack: 'border-blue-100',
    spinnerTop: 'border-t-blue-600',
  },
  {
    key: 'transactions',
    label: 'Transacciones',
    color: '#8b5cf6',
    gradientFrom: 'rgba(139, 92, 246, 0.25)',
    gradientTo: 'rgba(139, 92, 246, 0.01)',
    cardBg: 'bg-violet-50/70',
    cardBorder: 'border-violet-100',
    cardText: 'text-violet-700',
    spinnerTrack: 'border-violet-100',
    spinnerTop: 'border-t-violet-600',
  },
  {
    key: 'conversion',
    label: 'Conversión',
    color: '#f97316',
    gradientFrom: 'rgba(249, 115, 22, 0.25)',
    gradientTo: 'rgba(249, 115, 22, 0.01)',
    cardBg: 'bg-orange-50/70',
    cardBorder: 'border-orange-100',
    cardText: 'text-orange-700',
    spinnerTrack: 'border-orange-100',
    spinnerTop: 'border-t-orange-500',
  },
];

export const PERIODS: PeriodOption[] = [
  { key: '7D', label: '7 días' },
  { key: '1M', label: '30 días' },
  { key: '3M', label: '3 meses' },
  { key: '6M', label: '6 meses' },
  { key: '1Y', label: '1 año' },
];

export function formatCurrency(value: number): string {
  return `S/ ${value.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatNumber(value: number): string {
  return value.toLocaleString('es-PE');
}

export function formatGrowth(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}