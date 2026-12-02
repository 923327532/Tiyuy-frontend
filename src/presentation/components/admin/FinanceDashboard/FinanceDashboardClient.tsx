'use client';

import { useCallback, useMemo, useState } from 'react';
import { toast } from 'sonner';
import type { SubscriptionPlan } from '@/core/domain/entities/admin/finance';
import { FinanceHeader } from './components/header';
import { FinanceStats } from './components/stats/FinanceStats';
import { FinanceCharts } from './components/stats/FinanceCharts';
import { FinanceFiltersBar } from './components/filters/FinanceFiltersBar';
import { FinanceAdvancedFilters } from './components/filters/FinanceAdvancedFilters';
import { FinanceListPanel } from './components/table/FinanceListPanel';
import { useFinancePage } from './hooks/useFinancePage';
import { exportFinanceExcel } from './utils/financeExport';

const EMPTY_ADVANCED = {
  dateFrom: '',
  dateTo: '',
  minAmount: '',
  maxAmount: '',
  paymentMethod: '',
};

const scrollToList = () => {
  document.getElementById('finance-transactions')?.scrollIntoView({ behavior: 'smooth' });
};

export function FinanceDashboardClient() {
  const {
    stats,
    history,
    plansData,
    subscriptionsData,
    transactions,
    dateRange,
    txPage,
    isLoading,
    handleRefresh,
    setDateRange,
    setTxPage,
  } = useFinancePage();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState(EMPTY_ADVANCED);
  const [pageSize, setPageSize] = useState(10);

  const hasFilter = Boolean(searchQuery || statusFilter || Object.values(advancedFilters).some(Boolean));

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
    setTxPage(0);
  }, [setTxPage]);

  const handleStatusChange = useCallback((value: string) => {
    setStatusFilter(value);
    setTxPage(0);
  }, [setTxPage]);

  const handleKpiStatus = useCallback((value: string) => {
    setStatusFilter(value);
    setTxPage(0);
    scrollToList();
  }, [setTxPage]);

  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setStatusFilter('');
    setAdvancedFilters(EMPTY_ADVANCED);
    setTxPage(0);
  }, [setTxPage]);

  const handleAdvancedFilterChange = useCallback(
    (field: keyof typeof advancedFilters, value: string) => {
      setAdvancedFilters((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const handleApplyAdvancedFilters = useCallback(() => {
    setShowAdvancedFilters(false);
    setTxPage(0);
  }, [setTxPage]);

  const handleClearAdvancedFilters = useCallback(() => {
    setAdvancedFilters(EMPTY_ADVANCED);
  }, []);

  const handlePageSizeChange = useCallback((size: number) => {
    setPageSize(size);
  }, []);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesEmail = (t.userEmail || '').toLowerCase().includes(query);
        const matchesAmount = t.amount.toString().includes(query);
        const matchesMethod = (t.paymentMethod || '').toLowerCase().includes(query);
        if (!matchesEmail && !matchesAmount && !matchesMethod) return false;
      }
      if (statusFilter && t.status !== statusFilter) return false;
      if (advancedFilters.dateFrom && new Date(t.createdAt) < new Date(advancedFilters.dateFrom)) return false;
      if (advancedFilters.dateTo && new Date(t.createdAt) > new Date(advancedFilters.dateTo)) return false;
      if (advancedFilters.minAmount && t.amount < Number(advancedFilters.minAmount)) return false;
      if (advancedFilters.maxAmount && t.amount > Number(advancedFilters.maxAmount)) return false;
      if (advancedFilters.paymentMethod && t.paymentMethod !== advancedFilters.paymentMethod) return false;
      return true;
    });
  }, [transactions, searchQuery, statusFilter, advancedFilters]);

  const handleExport = useCallback(() => {
    if (filteredTransactions.length === 0) {
      toast.error('No hay transacciones para exportar');
      return;
    }

    exportFinanceExcel(filteredTransactions, {
      Búsqueda: searchQuery,
      Estado: statusFilter,
      Periodo: dateRange,
      'Desde': advancedFilters.dateFrom,
      'Hasta': advancedFilters.dateTo,
      'Monto mín.': advancedFilters.minAmount,
      'Monto máx.': advancedFilters.maxAmount,
      'Método': advancedFilters.paymentMethod,
    });

    toast.success('Transacciones exportadas', {
      description: `${filteredTransactions.length} transacciones descargadas en Excel`,
    });
  }, [filteredTransactions, searchQuery, statusFilter, dateRange, advancedFilters]);

  const pagedTransactions = useMemo(
    () => filteredTransactions.slice(txPage * pageSize, (txPage + 1) * pageSize),
    [filteredTransactions, txPage, pageSize]
  );

  return (
    <div className="admin-page space-y-4 sm:space-y-6">
      <FinanceHeader
        onRefresh={handleRefresh}
        onExport={handleExport}
        isRefreshing={isLoading}
      />

      <FinanceStats
        stats={stats}
        loading={isLoading}
        onSelectStatus={handleKpiStatus}
        onShowAll={() => {
          handleClearFilters();
          scrollToList();
        }}
      />

      <FinanceCharts
        stats={stats}
        history={history}
        plans={plansData as SubscriptionPlan[]}
        subscriptions={subscriptionsData}
        period={dateRange}
        onPeriodChange={setDateRange}
        onViewTransactions={scrollToList}
        loading={isLoading}
      />

      <FinanceFiltersBar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        statusFilter={statusFilter}
        onStatusChange={handleStatusChange}
        hasFilter={hasFilter}
        onClearFilters={handleClearFilters}
        onToggleFilters={() => setShowAdvancedFilters((value) => !value)}
        onExport={handleExport}
        filtersOpen={showAdvancedFilters}
      />

      {showAdvancedFilters && (
        <FinanceAdvancedFilters
          filters={advancedFilters}
          onChange={handleAdvancedFilterChange}
          onApply={handleApplyAdvancedFilters}
          onClear={handleClearAdvancedFilters}
          onClose={() => setShowAdvancedFilters(false)}
        />
      )}

      <div id="finance-transactions">
        <FinanceListPanel
          transactions={pagedTransactions}
          isLoading={isLoading}
          hasFilter={hasFilter}
          currentPage={txPage + 1}
          pageSize={pageSize}
          totalElements={filteredTransactions.length}
          onPageChange={(page) => setTxPage(page - 1)}
          onPageSizeChange={handlePageSizeChange}
          onClearFilters={handleClearFilters}
        />
      </div>
    </div>
  );
}
