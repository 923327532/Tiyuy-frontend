'use client';

import React, { useState } from 'react';
import {
  useSupportTickets,
  useSupportTicketsForChart,
  useSupportTicketStats,
  useUpdateSupportTicketStatus,
  useNotifyTicketUser,
} from '@/presentation/hooks/admin/useSupportTickets';
import { SupportTicket } from '@/core/domain/entities/Admin';
import { SupportHeader } from './components/SupportHeader';
import { SupportStatsGrid } from './components/SupportStatsGrid';
import { SupportChartSection } from './components/SupportChartSection';
import { SupportFeedSection } from './components/SupportFeedSection';
import { SupportModals } from './components/SupportModals';

export default function CommunicationsSupportPage() {
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState('');
  const [severity, setSeverity] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [detailModal, setDetailModal] = useState<SupportTicket | null>(null);
  const [notifyModal, setNotifyModal] = useState<SupportTicket | null>(null);

  const { data: ticketsPage, isLoading, isFetching, refetch } = useSupportTickets({
    status: status || undefined,
    category: category || undefined,
    severity: severity || undefined,
    search: search || undefined,
    page,
    size: pageSize,
  });
  const { data: chartPage, refetch: refetchChart } = useSupportTicketsForChart({ page: 0, size: 100 });
  const { data: stats, isLoading: statsLoading, refetch: refetchStats } = useSupportTicketStats();
  const updateStatus = useUpdateSupportTicketStatus();
  const notifyUser = useNotifyTicketUser();

  const handleRefresh = () => { void refetch(); void refetchChart(); void refetchStats(); };
  const handleClearFilters = () => { setSearch(''); setStatus(''); setCategory(''); setSeverity(''); setPage(0); };

  return (
    <div className="w-full space-y-4 px-2.5 py-3 sm:space-y-5 sm:px-4 sm:py-4 pb-16 sm:pb-6">
      <SupportHeader isFetching={isFetching} onRefresh={handleRefresh} />
      <SupportStatsGrid stats={stats} loading={statsLoading} />
      <SupportChartSection tickets={chartPage?.content ?? []} stats={stats} />
      <SupportFeedSection
        search={search}
        onSearchChange={(v) => { setSearch(v); setPage(0); }}
        status={status}
        onStatusChange={(v) => { setStatus(v); setPage(0); }}
        category={category}
        onCategoryChange={(v) => { setCategory(v); setPage(0); }}
        severity={severity}
        onSeverityChange={(v) => { setSeverity(v); setPage(0); }}
        onClearFilters={handleClearFilters}
        tickets={ticketsPage?.content ?? []}
        totalElements={ticketsPage?.totalElements ?? 0}
        totalPages={ticketsPage?.totalPages ?? 0}
        page={page}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={(s) => { setPageSize(s); setPage(0); }}
        isLoading={isLoading}
        onSelectDetail={setDetailModal}
        onSelectNotify={setNotifyModal}
      />
      <SupportModals
        detailModal={detailModal}
        onCloseDetail={() => setDetailModal(null)}
        onUpdateStatus={async (ticketId, st, notes) => { await updateStatus.mutateAsync({ ticketId, request: { status: st, adminNotes: notes } }); setDetailModal(null); }}
        notifyModal={notifyModal}
        onCloseNotify={() => setNotifyModal(null)}
        onNotify={async (ticketId, data) => { await notifyUser.mutateAsync({ ticketId, data }); setNotifyModal(null); }}
        isPending={notifyUser.isPending}
      />
    </div>
  );
}
