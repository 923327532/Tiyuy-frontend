'use client';


import { useCurrency } from '@/presentation/context/CurrencyContext';
import { useMemo } from 'react';
import { ArrowRight, BarChart2 } from 'lucide-react';
import { Doughnut, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import type { FinanceHistoryDto, SubscriptionPlan } from '@/core/domain/entities/admin/finance';
import { Card } from '@/presentation/components/ui/Card';
import {
  FINANCE_CHART_PERIODS,
  QUICK_SUMMARY_CONFIG,
  formatCurrencyCompact,
  formatCurrencyExact,
  formatNumber,
} from '../../config/finance.config';
import {
  PLAN_COLORS,
  financeChartOptions,
  getFinancePerformanceData,
} from '../../utils/financeCharts';
import { getPlanRevenueData } from '../../utils/financePlanRevenue';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface FinancePageStats {
  totalRevenue: number;
  totalSubscriptions: number;
  totalTransactions: number;
  averageTransactionValue: number;
  refundsTotal: number;
}

interface Props {
  stats?: FinancePageStats | null;
  history?: FinanceHistoryDto | null;
  plans: SubscriptionPlan[];
  subscriptions?: Record<string, any>[];
  period: string;
  onPeriodChange: (period: string) => void;
  onViewTransactions?: () => void;
  loading?: boolean;
}

const QUICK_ITEM_HINTS: Record<string, string> = {
  'total-transactions': 'Transacciones registradas',
  'avg-transaction': 'Por transacción',
  refunds: 'Devoluciones realizadas',
  'total-subscriptions': 'Suscripciones totales',
};

export function FinanceCharts({
  stats,
  history,
  plans,
  subscriptions = [],
  period,
  onPeriodChange,
  onViewTransactions,
}: Props) {
  useCurrency();
  const totalRevenue = stats?.totalRevenue ?? 0;
  const totalSubscriptions = stats?.totalSubscriptions ?? 0;

  const performanceData = useMemo(() => getFinancePerformanceData(history), [history]);
  const planData = useMemo(
    () => getPlanRevenueData(plans, subscriptions, totalRevenue),
    [plans, subscriptions, totalRevenue]
  );

  const planValues = planData.datasets[0]?.data ?? [];
  const planTotal = planData.total || 0;
  const headlineRevenue = planTotal > 0 ? planTotal : totalRevenue;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6">
      <Card className="col-span-1 lg:col-span-7 p-3 sm:p-6 min-h-[300px] sm:h-[380px]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3 sm:mb-4 gap-2 sm:gap-0">
          <h3 className="text-xs sm:text-sm font-semibold text-gray-900">Ingresos Mensuales</h3>
          <div className="flex gap-1 flex-wrap">
            {FINANCE_CHART_PERIODS.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => onPeriodChange(item.value)}
                className={`px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded-lg transition-colors ${
                  period === item.value
                    ? 'bg-teal-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="h-[180px] sm:h-[260px]">
          <Line data={performanceData} options={financeChartOptions} />
        </div>
        <div className="flex items-center gap-3 sm:gap-4 mt-2 text-[10px] sm:text-xs">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-teal-500 rounded-full" /> Ingresos
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-purple-500 rounded-full" /> Suscripciones
          </span>
        </div>
      </Card>

      <div className="col-span-1 lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <Card className="p-3 sm:p-4 min-h-[300px] sm:h-[380px] flex flex-col">
          <h3 className="text-xs sm:text-sm font-semibold text-gray-900 mb-2 sm:mb-3">
            Ingresos por Plan
          </h3>
          <div className="h-32 sm:h-40 flex items-center justify-center relative shrink-0">
            {planData.labels.length > 0 ? (
              <>
                <Doughnut
                  data={planData}
                  options={{
                    maintainAspectRatio: false,
                    cutout: '72%',
                    radius: '92%',
                    plugins: { legend: { display: false } },
                  }}
                />
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                  <p className="text-base sm:text-xl font-bold tabular-nums text-slate-800">
                    {formatCurrencyCompact(headlineRevenue)}
                  </p>
                  <p className="mt-0.5 text-[10px] sm:text-xs font-medium text-slate-500">
                    Total ingresos
                  </p>
                </div>
              </>
            ) : (
              <p className="text-[10px] sm:text-xs text-slate-400">Sin ingresos por plan</p>
            )}
          </div>
          <div className="space-y-0.5 sm:space-y-1 mt-2 overflow-y-auto pr-1">
            {(planData.labels ?? []).map((label, index) => {
              const value = Number(planValues[index] || 0);
              const percentage = Math.round((value / (planTotal || 1)) * 100);
              return (
                <div
                  key={String(label)}
                  className="w-full flex items-center justify-between gap-2 text-[10px] sm:text-xs py-0.5 px-1 rounded"
                >
                  <span className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                    <span
                      className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: PLAN_COLORS[index % PLAN_COLORS.length] }}
                    />
                    <span className="truncate font-medium text-slate-600">{label}</span>
                  </span>
                  <span className="text-slate-500 flex-shrink-0 tabular-nums whitespace-nowrap">
                    {formatCurrencyExact(value)} ({percentage}%)
                  </span>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-3 sm:p-4 min-h-[300px] sm:h-[380px] flex flex-col">
          <h3 className="text-xs sm:text-sm font-semibold text-gray-900 mb-2 sm:mb-3">
            Resumen Rápido
          </h3>
          <p className="text-lg sm:text-2xl font-bold tabular-nums text-gray-900">
            {formatCurrencyCompact(headlineRevenue)}
          </p>
          <p className="text-[10px] sm:text-xs text-gray-500 mt-0.5 sm:mt-1">
            Ingresos totales · {formatNumber(totalSubscriptions)} suscripciones
          </p>
          <div className="space-y-1.5 sm:space-y-2 mt-2 sm:mt-3">
            {QUICK_SUMMARY_CONFIG.map((item) => {
              const raw = Number((stats as any)?.[item.key] ?? 0);
              const display =
                item.format === 'currency' ? formatCurrencyCompact(raw) : formatNumber(raw);
              return (
                <div key={item.id} className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-[10px] sm:text-xs font-medium text-gray-600 flex-shrink-0">
                      {item.badge}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-xs font-medium text-gray-900 truncate">
                        {item.label}
                      </p>
                      <p className="text-[9px] sm:text-xs text-gray-500 truncate">
                        {QUICK_ITEM_HINTS[item.id] ?? 'Indicador financiero'}
                      </p>
                    </div>
                  </div>
                  <p className="text-[10px] sm:text-xs font-medium flex-shrink-0 tabular-nums">
                    {display}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="mt-auto border-t border-slate-100 pt-2 sm:pt-3">
            <button
              type="button"
              onClick={onViewTransactions}
              className="group flex w-full items-center justify-between gap-2 text-[10px] sm:text-xs font-medium text-slate-400 transition-colors hover:text-teal-700"
            >
              <span className="flex items-center gap-1.5">
                <BarChart2 className="h-3.5 w-3.5" aria-hidden="true" />
                Ver detalle de transacciones
              </span>
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
