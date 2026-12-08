import { type FilterKey, formatCurrency, formatNumber } from '../types';

export function buildChartOptions(activeFilter: FilterKey) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 600, easing: 'easeInOutQuart' as const },
    transitions: { active: { animation: { duration: 300 } } },
    interaction: { intersect: false, mode: 'index' as const },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.98)',
        titleColor: '#0f172a',
        titleFont: { size: 12, weight: 'bold' as const },
        bodyColor: '#334155',
        bodyFont: { size: 12 },
        borderColor: 'rgba(15, 23, 42, 0.1)',
        borderWidth: 1,
        padding: 10,
        cornerRadius: 10,
        displayColors: true,
        boxPadding: 5,
        callbacks: {
          label: (context: any) => {
            const value = context.parsed.y;
            if (activeFilter === 'revenue') return ` ${formatCurrency(value)}`;
            if (activeFilter === 'conversion') return ` ${value.toFixed(1)}%`;
            return ` ${formatNumber(value)}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: '#94a3b8',
          font: { size: 10, family: "'Inter', sans-serif" },
          maxTicksLimit: 5,
          maxRotation: 0,
          autoSkip: true,
        },
        border: { display: false },
      },
      y: {
        beginAtZero: true,
        grace: '15%',
        grid: { color: 'rgba(15, 23, 42, 0.05)', drawBorder: false },
        ticks: {
          color: '#94a3b8',
          font: { size: 10, family: "'Inter', sans-serif" },
          padding: 6,
          maxTicksLimit: 6,
          callback: (value: any) => {
            if (activeFilter === 'revenue') {
              return value >= 1000 ? `S/ ${(value / 1000).toFixed(1)}K` : `S/ ${value}`;
            }
            if (activeFilter === 'conversion') return `${value}%`;
            return value >= 1000 ? `${(value / 1000).toFixed(1)}K` : value;
          },
        },
        border: { display: false },
      },
    },
  };
}