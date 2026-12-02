/**
 * Finance Dashboard Page Hook
 * Mirrors useCampaignsPage.ts structure
 */

import { useState, useMemo, useCallback } from 'react';
import {
  useFinanceHistory,
  useFinanceDashboard,
  useFinanceTransactions,
  useFailedPaymentsList,
  usePendingSubscriptionsList,
  useTopPayersList,
} from '@/presentation/hooks/admin/useAdminFinance';
import { useFinanceStats } from '@/presentation/hooks/admin/useAdminDashboard';
import {
  useAdminSubscriptions,
  useSubscriptionPlans,
} from '@/presentation/hooks/admin/useAdminPlans';
import type { Transaction } from '@/core/domain/entities/admin/finance';
import { mapPaymentRowsToTransactions } from '../utils/financeTransactions';
import {
  formatCurrencyCompact,
  formatCurrencyExact,
  formatNumber,
  getFinanceHistorySummary,
} from '../config/finance.config';

interface FinanceDashboardData {
  summary?: Record<string, any>;
  failedPayments?: any[];
  pendingSubscriptions?: any[];
  topPayers?: any[];
}

interface FinancePageState {
  stats: {
    totalRevenue: number;
    monthlyRevenue: number;
    activeSubscriptions: number;
    totalCommissions: number;
    pendingPayments: number;
    failedPayments: number;
    revenueGrowth: number;
    monthlyGrowth: number;
    subscriptionsGrowth: number;
    commissionsGrowth: number;
    pendingGrowth: number;
    failedGrowth: number;
    totalTransactions: number;
    averageTransactionValue: number;
    refundsTotal: number;
    totalSubscriptions: number;
  };
  statsLoading: boolean;
  history: any;
  historyLoading: boolean;
  dashboardData: FinanceDashboardData;
  dashboardLoading: boolean;
  failedPaymentsData: any[];
  pendingSubsData: any[];
  topPayersData: any[];
  subscriptionsData: any[];
  plansData: any[];
  transactions: Transaction[];
  dateRange: string;
  txPage: number;
  activityPage: number;
  setDateRange: (range: string) => void;
  setTxPage: (page: number) => void;
  setActivityPage: (page: number) => void;
  handleRefresh: () => void;
  isLoading: boolean;
}

export function useFinancePage(): FinancePageState {
  const [dateRange, setDateRange] = useState('30D');
  const [txPage, setTxPage] = useState(0);
  const [activityPage, setActivityPage] = useState(0);
  const TX_PER_PAGE = 5;
  const ACTIVITY_PER_PAGE = 5;

  // ── Data Hooks ──
  const { data: financeStats } = useFinanceStats();
  const { data: history, isLoading: historyLoading } = useFinanceHistory(dateRange);
  const { data: dashboardData, isLoading: dashboardLoading } = useFinanceDashboard();
  const { data: failedPaymentsData } = useFailedPaymentsList();
  const { data: pendingSubsData } = usePendingSubscriptionsList();
  const { data: topPayersData } = useTopPayersList();
  const { data: realTransactionsData } = useFinanceTransactions(200);
  const { data: subscriptionsData } = useAdminSubscriptions(undefined, { page: 0, size: 100 });
  const { data: plansData } = useSubscriptionPlans();

  const transactionsLoading = dashboardLoading;

  // El reporte puede llegar como arreglo o como página { content: [] }.
  const subscriptionsList = useMemo(() => {
    if (Array.isArray(subscriptionsData)) return subscriptionsData as any[];
    const content = (subscriptionsData as any)?.content;
    return Array.isArray(content) ? (content as any[]) : [];
  }, [subscriptionsData]);

  // Reset pagination when date range changes
  const handleDateRangeChange = useCallback((range: string) => {
    setDateRange(range);
    setTxPage(0);
    setActivityPage(0);
  }, []);

  // ── Derived Stats ──
  const stats = useMemo(() => {
    const dashboard = (dashboardData || {}) as Record<string, any>;
    const summary = dashboard.summary || {};
    const failedPaymentsList = Array.isArray(dashboard.failedPayments) ? dashboard.failedPayments : [];
    const pendingSubscriptions = Array.isArray(dashboard.pendingSubscriptions) ? dashboard.pendingSubscriptions : [];
    const subscriptions = subscriptionsList;

    const totalRevenue = financeStats?.totalRevenue ?? summary?.monto_total_soles ?? 0;
    const monthlyRevenue = financeStats?.revenueThisMonth ?? 0;
    const activeSubscriptions = financeStats?.activeSubscriptions ??
      subscriptions.reduce(
        (sum: number, s: any) => sum + (Number(s.suscripciones_activas) || 1),
        0
      );
    const totalCommissions = Number(summary?.monto_total_soles ?? 0) * 0.1;
    const pendingPayments = Number(summary?.pagos_pendientes ?? pendingSubscriptions.length ?? 0);
    const failedPayments = Number(summary?.pagos_fallidos ?? failedPaymentsList.length ?? 0);

    const historySummary = getFinanceHistorySummary(history);

    return {
      totalRevenue,
      monthlyRevenue,
      activeSubscriptions,
      totalCommissions,
      pendingPayments,
      failedPayments,
      ...historySummary,
      totalTransactions: financeStats?.totalTransactions ?? 0,
      averageTransactionValue: financeStats?.averageTransactionValue ?? 0,
      refundsTotal: financeStats?.refundsTotal ?? 0,
      totalSubscriptions: financeStats?.totalSubscriptions ?? subscriptions.length,
    };
  }, [financeStats, dashboardData, subscriptionsList, history]);

  // ── Transactions ──
  const transactions = useMemo((): Transaction[] => {
    // Fuente principal: pagos reales del backend (todas las transacciones).
    const realTransactions = mapPaymentRowsToTransactions(
      Array.isArray(realTransactionsData) ? realTransactionsData : []
    );
    if (realTransactions.length > 0) return realTransactions;

    // Respaldo: reportes agregados si el endpoint de pagos no está disponible.
    const items: Transaction[] = [];
    let idCounter = 0;
    const dashboard = (dashboardData || {}) as Record<string, any>;
    const failedPaymentsList = Array.isArray(failedPaymentsData) && failedPaymentsData.length > 0
      ? failedPaymentsData
      : Array.isArray(dashboard.failedPayments) ? dashboard.failedPayments : [];
    const pendingSubs = Array.isArray(pendingSubsData) && pendingSubsData.length > 0
      ? pendingSubsData
      : Array.isArray(dashboard.pendingSubscriptions) ? dashboard.pendingSubscriptions : [];
    const topPayers = Array.isArray(topPayersData) && topPayersData.length > 0
      ? topPayersData
      : Array.isArray(dashboard.topPayers) ? dashboard.topPayers : [];

    // Failed payments
    failedPaymentsList.forEach((t: any) => {
      items.push({
        id: t.pago_id || ++idCounter,
        userId: t.user_id || 0,
        userEmail: t.email || '—',
        type: 'PAYMENT',
        amount: Number(t.monto_intentado) || 0,
        currency: 'PEN',
        status: 'FAILED',
        description: `Pago fallido - ${t.metodo_pago || 'Método desconocido'}`,
        paymentMethod: t.metodo_pago || '—',
        createdAt: t.fecha_intento || new Date().toISOString(),
      });
    });

    // Top payers (completed payments)
    topPayers.forEach((t: any) => {
      items.push({
        id: ++idCounter,
        userId: t.user_id || 0,
        userEmail: t.nombre_usuario || t.email || '—',
        type: 'PAYMENT',
        amount: Number(t.total_pagado_soles) || 0,
        currency: 'PEN',
        status: 'COMPLETED',
        description: `Pago completado - ${t.plan || 'Plan'}`,
        paymentMethod: t.metodos_usados || '—',
        createdAt: t.ultimo_pago || new Date().toISOString(),
      });
    });

    // Pending subscriptions
    pendingSubs.forEach((t: any) => {
      items.push({
        id: t.suscripcion_id || ++idCounter,
        userId: t.user_id || 0,
        userEmail: t.email || '—',
        type: 'PAYMENT',
        amount: Number(t.precio_final) || 0,
        currency: 'PEN',
        status: 'PENDING',
        description: `Suscripción pendiente - ${t.plan || 'Plan'}`,
        paymentMethod: '—',
        createdAt: t.fecha_creacion || new Date().toISOString(),
      });
    });

    return items
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [realTransactionsData, dashboardData, failedPaymentsData, pendingSubsData, topPayersData]);

  const isLoading = dashboardLoading || historyLoading;

  const handleRefresh = useCallback(() => {
    // Force refetch by invalidating queries - this will be handled by react-query
    window.location.reload();
  }, []);

  return {
    stats,
    statsLoading: false,
    history,
    historyLoading,
    dashboardData: dashboardData as FinanceDashboardData,
    dashboardLoading,
    failedPaymentsData: failedPaymentsData || [],
    pendingSubsData: pendingSubsData || [],
    topPayersData: topPayersData || [],
    subscriptionsData: subscriptionsList,
    plansData: plansData || [],
    transactions,
    dateRange,
    txPage,
    activityPage,
    setDateRange: handleDateRangeChange,
    setTxPage,
    setActivityPage,
    handleRefresh,
    isLoading,
  };
}