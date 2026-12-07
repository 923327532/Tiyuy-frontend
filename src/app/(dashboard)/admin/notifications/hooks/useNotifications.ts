'use client';

import { useState, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { showToast } from '@/presentation/components/ui/Toast/Toast';
import type { AlertFormData, HistoryFiltersState, NotificationFormData } from './types';

export function useNotifications() {
  const queryClient = useQueryClient();

  const [newNotification, setNewNotification] = useState<NotificationFormData>({
    subject: '',
    message: '',
    userIds: [],
    roles: [],
    agencyIds: [],
    sendToAll: false,
    sendEmail: true,
    sendInApp: true,
  });

  const [newAlert, setNewAlert] = useState<AlertFormData>({
    subject: '',
    message: '',
    alertType: 'EMERGENCY',
    status: 'SENDING',
    userIds: [],
    roles: [],
    sendToAll: true,
    sendEmail: true,
    sendInApp: true,
    sendPush: false,
    scheduledFor: undefined,
  });

  const [historyFilters, setHistoryFilters] = useState<HistoryFiltersState>({
    page: 0,
    size: 10,
    typeFilter: '',
    searchQuery: '',
  });

  const [activeTab, setActiveTab] = useState<'send' | 'alerts' | 'history'>('send');
  const [openActionMenu, setOpenActionMenu] = useState<number | null>(null);
  const [showHistoryFilter, setShowHistoryFilter] = useState(false);
  const [detailItem, setDetailItem] = useState<{ type: 'notification' | 'alert'; data: any } | null>(null);

  const handleSendNotification = useCallback((sendNotification: any) => {
    if (!newNotification.subject || !newNotification.message) return;
    const hasTargets =
      newNotification.sendToAll ||
      newNotification.userIds.length > 0 ||
      newNotification.roles.length > 0 ||
      newNotification.agencyIds.length > 0;

    if (!hasTargets) {
      showToast('error', 'Destinatarios requeridos', 'Selecciona al menos un destinatario antes de enviar');
      return;
    }

    sendNotification.mutate(newNotification, {
      onSuccess: () => {
        showToast('success', 'Notificación enviada', 'La notificación se envió a los destinatarios seleccionados');
        setNewNotification({
          subject: '',
          message: '',
          userIds: [],
          roles: [],
          agencyIds: [],
          sendToAll: false,
          sendEmail: true,
          sendInApp: true,
        });
        queryClient.invalidateQueries({ queryKey: ['notifications'] });
      },
      onError: (error: any) => {
        showToast('error', 'Error al enviar', error?.message || 'Ocurrió un error al enviar la notificación');
      },
    });
  }, [newNotification, queryClient]);

  const toggleUserSelection = useCallback((userId: number) => {
    setNewNotification((prev) => ({
      ...prev,
      userIds: prev.userIds.includes(userId) ? prev.userIds.filter((id) => id !== userId) : [...prev.userIds, userId],
    }));
  }, []);

  const toggleRoleSelection = useCallback((role: string) => {
    setNewNotification((prev) => ({
      ...prev,
      roles: prev.roles.includes(role) ? prev.roles.filter((r) => r !== role) : [...prev.roles, role],
    }));
  }, []);

  const toggleAgencySelection = useCallback((agencyRuc: string) => {
    setNewNotification((prev) => ({
      ...prev,
      agencyIds: prev.agencyIds.includes(agencyRuc) ? prev.agencyIds.filter((r) => r !== agencyRuc) : [...prev.agencyIds, agencyRuc],
    }));
  }, []);

  const getAlertTypeLabel = useCallback((type: string) => {
    const map: Record<string, string> = {
      EMERGENCY: 'Emergencia',
      SYSTEM: 'Sistema',
      ANNOUNCEMENT: 'Anuncio',
      MARKETING: 'Marketing',
      SECURITY: 'Seguridad',
    };
    return map[type] || type;
  }, []);

  const getDeliveryStatus = useCallback((item: any) => {
    if (!item.status || item.status === 'SENT' || item.status === 'completed') return { label: 'Entregado', color: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70', dot: 'bg-emerald-500' };
    if (item.status === 'FAILED' || item.status === 'error') return { label: 'Error', color: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200/70', dot: 'bg-rose-500' };
    if (item.status === 'PARTIAL') return { label: 'Parcial', color: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/70', dot: 'bg-amber-500' };
    if (item.status === 'SCHEDULED') return { label: 'Programado', color: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200/70', dot: 'bg-sky-500' };
    if (item.status === 'DRAFT') return { label: 'Borrador', color: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200/80', dot: 'bg-slate-400' };
    return { label: 'Pendiente', color: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/70', dot: 'bg-amber-500' };
  }, []);

  const getChannels = useCallback((item: any) => {
    const channels: { label: string; active: boolean }[] = [];
    if (item.sendEmail) channels.push({ label: 'Email', active: true });
    if (item.sendInApp) channels.push({ label: 'Web', active: true });
    if (item.sendPush) channels.push({ label: 'Push', active: true });
    return channels;
  }, []);

  return {
    newNotification, setNewNotification, newAlert, setNewAlert,
    historyFilters, setHistoryFilters, activeTab, setActiveTab,
    openActionMenu, setOpenActionMenu, showHistoryFilter, setShowHistoryFilter,
    detailItem, setDetailItem, handleSendNotification, toggleUserSelection,
    toggleRoleSelection, toggleAgencySelection, getAlertTypeLabel, getDeliveryStatus, getChannels,
  };
}

