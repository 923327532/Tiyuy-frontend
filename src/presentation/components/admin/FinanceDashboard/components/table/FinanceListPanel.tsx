'use client';

import type { Transaction } from '@/core/domain/entities/admin/finance';
import {
  UsersEmptyState,
  UsersErrorState,
  UsersLoadingState,
} from '@/presentation/components/admin/users/components/page-feedback';
import { UsersPagination } from '@/presentation/components/admin/users/components/pagination';
import { FinanceTable } from './FinanceTable';

interface Props {
  transactions: Transaction[];
  isLoading: boolean;
  error?: string;
  hasFilter: boolean;
  currentPage: number;
  pageSize: number;
  totalElements: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onClearFilters: () => void;
  onRetry?: () => void;
}

export function FinanceListPanel({
  transactions,
  isLoading,
  error,
  hasFilter,
  currentPage,
  pageSize,
  totalElements,
  onPageChange,
  onPageSizeChange,
  onClearFilters,
  onRetry,
}: Props) {
  const hasTransactions = transactions.length > 0;

  return (
    <div className="finance-list-panel bg-white rounded-xl shadow-lg border border-slate-100">
      {isLoading && <UsersLoadingState message="Cargando transacciones..." />}

      {Boolean(error) && <UsersErrorState error={error} onRetry={onRetry ?? onClearFilters} />}

      {!isLoading && !error && !hasTransactions && (
        <UsersEmptyState
          onClear={onClearFilters}
          title={hasFilter ? 'No se encontraron transacciones' : 'No hay transacciones recientes'}
          description={
            hasFilter
              ? 'Intenta ajustar tu búsqueda o los filtros aplicados.'
              : 'Las transacciones aparecerán aquí cuando se registren.'
          }
        />
      )}

      {!isLoading && !error && hasTransactions && (
        <>
          <FinanceTable transactions={transactions} />
          <UsersPagination
            currentPage={currentPage}
            pageSize={pageSize}
            totalElements={totalElements}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
            itemLabel="transacciones"
          />
        </>
      )}
    </div>
  );
}
