'use client';

import { FinanceBanner } from './FinanceBanner';

interface Props {
  className?: string;
  onRefresh: () => void;
  onExport: () => void;
  isRefreshing?: boolean;
}

export function FinanceHeader({ className = '', onRefresh, onExport, isRefreshing }: Props) {
  return (
    <section aria-label="Encabezado de gestión financiera" className={`finance-header ${className}`.trim()}>
      <FinanceBanner onRefresh={onRefresh} onExport={onExport} isRefreshing={isRefreshing} />
    </section>
  );
}
