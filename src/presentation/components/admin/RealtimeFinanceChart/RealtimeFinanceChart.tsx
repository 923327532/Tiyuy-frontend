'use client';

import { useState, useCallback } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useFinanceHistory } from '@/presentation/hooks/useAdmin';
import { FILTERS, type FilterKey } from './types';
import { useRealtimeChartData } from './hooks/useRealtimeChartData';
import { ChartControls } from './components/ChartControls';
import { ChartKpiRow } from './components/ChartKpiRow';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler
);

export function RealtimeFinanceChart() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('revenue');
  const [activePeriod, setActivePeriod] = useState('1M');

  const { data: history, isLoading } = useFinanceHistory(activePeriod);
  const activeConfig = FILTERS.find((f) => f.key === activeFilter) ?? FILTERS[0];

  const handleFilterChange = useCallback((key: FilterKey) => {
    setActiveFilter(key);
  }, []);

  const handlePeriodChange = useCallback((period: string) => {
    setActivePeriod(period);
  }, []);

  const { chartData, options, kpiCards } = useRealtimeChartData(
    history,
    activeFilter,
    activeConfig
  );

  const hasData = Boolean(history?.labels && history.labels.length > 0);

  return (
    <div className="bg-white">
      <ChartControls
        activeFilter={activeFilter}
        activePeriod={activePeriod}
        onFilterChange={handleFilterChange}
        onPeriodChange={handlePeriodChange}
      />

      <ChartKpiRow cards={kpiCards} activeConfig={activeConfig} />

      <div className="px-4 pt-2 pb-5 sm:px-6 sm:pb-6">
        <div className="h-64 w-full rounded-xl border border-slate-100 bg-slate-50/30 p-3 sm:h-80 sm:p-4">
          {isLoading ? (
            <div className="flex h-full items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <div
                  className={`h-7 w-7 animate-spin rounded-full border-[3px] ${activeConfig.spinnerTrack} ${activeConfig.spinnerTop}`}
                />
                <span className="text-xs font-medium text-slate-500">Cargando datos...</span>
              </div>
            </div>
          ) : !hasData ? (
            <div className="flex h-full items-center justify-center">
              <p className="text-xs font-medium text-slate-400 sm:text-sm">
                No hay datos disponibles para este período
              </p>
            </div>
          ) : (
            <Line options={options} data={chartData} />
          )}
        </div>
      </div>
    </div>
  );
}