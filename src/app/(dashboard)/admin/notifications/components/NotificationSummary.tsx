'use client';

import { CheckCircle2 } from 'lucide-react';

interface NotificationSummaryProps {
  newNotification: {
    sendToAll: boolean;
    roles: string[];
    userIds: number[];
    agencyIds: string[];
  };
}

export function NotificationSummary({ newNotification }: NotificationSummaryProps) {
  const hasAny =
    newNotification.sendToAll ||
    newNotification.roles.length > 0 ||
    newNotification.userIds.length > 0 ||
    newNotification.agencyIds.length > 0;

  if (!hasAny) return null;

  return (
    <div className="flex items-start gap-2 rounded-xl border border-teal-200/70 bg-teal-50/70 px-3.5 py-2.5 text-xs text-teal-900">
      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-700" />
      <p className="leading-relaxed">
        <strong>Alcance seleccionado:</strong>{' '}
        {newNotification.sendToAll ? (
          'Todos los usuarios registrados'
        ) : (
          <>
            {newNotification.roles.length > 0 && `Roles (${newNotification.roles.join(', ')})`}
            {newNotification.userIds.length > 0 && `${newNotification.roles.length > 0 ? ' • ' : ''}${newNotification.userIds.length} usuario(s)`}
            {newNotification.agencyIds.length > 0 && `${newNotification.roles.length > 0 || newNotification.userIds.length > 0 ? ' • ' : ''}${newNotification.agencyIds.length} RUC`}
          </>
        )}
      </p>
    </div>
  );
}
