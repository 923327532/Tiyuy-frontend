'use client';

import { useQueryClient } from '@tanstack/react-query';
import { useUserSearch } from '@/presentation/hooks/useUserSearch';
import {
  useSendNotification,
  useNotificationHistory,
  useNotificationTypes,
  useAdminAlertStats,
  useCreateAdminAlert,
  useAdminAlerts,
  useSendAdminAlertNow,
  useDeleteAdminAlert,
  useDeleteNotificationHistory,
} from '@/presentation/hooks/useAnalytics';
import { ToastContainer, showToast } from '@/presentation/components/ui/Toast/Toast';
import { NotificationsHeader } from './components/NotificationsHeader';
import { NotificationTabs } from './components/NotificationTabs';
import { SendNotificationForm } from './components/SendNotificationForm';
import { CreateAlertForm } from './components/CreateAlertForm';
import { HistorySection } from './components/HistorySection';
import { useState } from 'react';
import { DetailModal } from './components/DetailModal';
import { ConfirmDeleteModal } from './components/ConfirmDeleteModal';
import { useNotifications } from './hooks/useNotifications';
import { useFilteredHistory } from './hooks/useFilteredHistory';
import { AlertTriangle, Bell, Megaphone, Settings, Shield, TrendingUp } from 'lucide-react';

export default function AdminNotificationsPage() {
  const queryClient = useQueryClient();
  const sendNotification = useSendNotification();
  const userSearch = useUserSearch(300);
  const agentSearch = useUserSearch(300);

  useNotificationTypes();
  useAdminAlertStats();

  const createAdminAlert = useCreateAdminAlert();
  useSendAdminAlertNow();
  const deleteAdminAlert = useDeleteAdminAlert();
  const deleteNotificationHistory = useDeleteNotificationHistory();

  const state = useNotifications();
  const [deleteTarget, setDeleteTarget] = useState<{ type: 'notification' | 'alert'; id: number | string; title?: string } | null>(null);

  const { data: notificationHistory, isLoading: isLoadingHistory, refetch: refetchHistory } = useNotificationHistory(
    30, '', state.historyFilters.page, state.historyFilters.size
  );
  const { data: notificationHistoryAll, refetch: refetchAll } = useNotificationHistory(30, '', 0, 1000);
  const { data: adminAlerts, isLoading: isLoadingAdminAlerts, refetch: refetchAlerts } = useAdminAlerts({
    page: state.historyFilters.page, size: state.historyFilters.size,
  });
  const { data: adminAlertsAll, refetch: refetchAlertsAll } = useAdminAlerts({ page: 0, size: 1000 });

  const { filteredNotifications, filteredAlerts } = useFilteredHistory(
    notificationHistory, adminAlerts, state.historyFilters
  );

  const handleRefresh = () => {
    refetchHistory();
    refetchAll();
    refetchAlerts();
    refetchAlertsAll();
  };

  const getAlertTypeIconComponent = (type: string) => {
    const icons: Record<string, React.ReactNode> = {
      EMERGENCY: <AlertTriangle className="h-5 w-5" />,
      SYSTEM: <Settings className="h-5 w-5" />,
      ANNOUNCEMENT: <Megaphone className="h-5 w-5" />,
      MARKETING: <TrendingUp className="h-5 w-5" />,
      SECURITY: <Shield className="h-5 w-5" />,
    };
    return icons[type] || <Bell className="h-5 w-5" />;
  };

  const handleSendAlert = () => {
    if (!state.newAlert.subject || !state.newAlert.message) {
      showToast('error', 'Campos incompletos', 'Completa el asunto y mensaje');
      return;
    }
    const payload = {
      ...state.newAlert,
      alertType: (state.newAlert.alertType === 'SECURITY' ? 'SYSTEM' : state.newAlert.alertType) as any,
    };
    createAdminAlert.mutate(payload, {
      onSuccess: () => {
        showToast('success', 'Alerta enviada', 'La alerta se envió a los destinatarios seleccionados');
        state.setNewAlert({
          subject: '', message: '', alertType: 'EMERGENCY', status: 'SENDING',
          userIds: [], roles: [], sendToAll: true, sendEmail: true, sendInApp: true, sendPush: false,
        });
        queryClient.invalidateQueries({ queryKey: ['admin', 'alerts'] });
      },
      onError: (err: any) => showToast('error', 'Error al enviar alerta', err?.message || 'Error inesperado'),
    });
  };

  const handleDelete = (type: 'notification' | 'alert', id: number | string) => {
    const callbacks = {
      onSuccess: () => {
        showToast('success', 'Eliminado', `${type === 'alert' ? 'Alerta' : 'Notificación'} eliminada del historial`);
        handleRefresh();
      },
      onError: (err: any) => {
        const msg = err?.response?.data?.message || err?.message || 'No se pudo eliminar el registro';
        showToast('error', 'No se pudo eliminar', msg);
      },
    };
    if (type === 'alert') deleteAdminAlert.mutate(Number(id), callbacks);
    else deleteNotificationHistory.mutate(Number(id), callbacks);
  };

  return (
    <div className="w-full space-y-4 px-2.5 py-3 pb-16 sm:space-y-5 sm:px-4 sm:py-4 sm:pb-6">
      <ToastContainer />

      <NotificationsHeader
        notificationHistoryAll={notificationHistoryAll ?? null}
        adminAlerts={adminAlertsAll ?? null}
        loading={isLoadingHistory || isLoadingAdminAlerts}
        onRefresh={handleRefresh}
      />

      <NotificationTabs activeTab={state.activeTab} onTabChange={state.setActiveTab} />

      {state.activeTab === 'send' && (
        <SendNotificationForm
          newNotification={state.newNotification}
          setNewNotification={state.setNewNotification}
          sendNotification={sendNotification}
          userSearch={userSearch}
          agentSearch={agentSearch}
          onSend={() => state.handleSendNotification(sendNotification)}
          toggleUserSelection={state.toggleUserSelection}
          toggleRoleSelection={state.toggleRoleSelection}
          toggleAgencySelection={state.toggleAgencySelection}
        />
      )}

      {state.activeTab === 'alerts' && (
        <CreateAlertForm
          newAlert={state.newAlert}
          setNewAlert={state.setNewAlert}
          createAdminAlert={createAdminAlert}
          onSend={handleSendAlert}
        />
      )}

      {state.activeTab === 'history' && (
        <HistorySection
          filteredNotifications={filteredNotifications}
          filteredAlerts={filteredAlerts}
          isLoadingHistory={isLoadingHistory}
          isLoadingAdminAlerts={isLoadingAdminAlerts}
          notificationHistory={notificationHistory ?? null}
          adminAlerts={adminAlerts ?? null}
          historyFilters={state.historyFilters}
          onSearchChange={(q: string) => state.setHistoryFilters((p) => ({ ...p, searchQuery: q, page: 0 }))}
          onTypeFilterChange={(f: string) => state.setHistoryFilters((p) => ({ ...p, typeFilter: f, page: 0 }))}
          onPageChange={(page: number) => state.setHistoryFilters((p) => ({ ...p, page }))}
          onPageSizeChange={(size: number) => state.setHistoryFilters((p) => ({ ...p, size, page: 0 }))}
          onShowFilterChange={state.setShowHistoryFilter}
          showFilter={state.showHistoryFilter}
          getDeliveryStatus={state.getDeliveryStatus}
          getChannels={state.getChannels}
          getAlertTypeIcon={getAlertTypeIconComponent}
          getAlertTypeLabel={state.getAlertTypeLabel}
          onViewDetail={(type: 'notification' | 'alert', data: any) => state.setDetailItem({ type, data })}
          onRequestDelete={setDeleteTarget}
          openActionMenu={state.openActionMenu}
          setOpenActionMenu={(id: any) => state.setOpenActionMenu(id === null ? null : Number(id))}
        />
      )}

      <DetailModal
        detailItem={state.detailItem}
        onClose={() => state.setDetailItem(null)}
        onRequestDelete={setDeleteTarget}
        getDeliveryStatus={state.getDeliveryStatus}
        getChannels={state.getChannels}
        getAlertTypeLabel={state.getAlertTypeLabel}
      />

      <ConfirmDeleteModal
        target={deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) handleDelete(deleteTarget.type, deleteTarget.id);
        }}
      />
    </div>
  );
}


