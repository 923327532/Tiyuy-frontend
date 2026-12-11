'use client';

import type { UserListItem } from '@/core/domain/entities/Admin';

import { RoleBadge, StatusBadge } from '../table/components/UserBadges';

import { UserAvatar } from './UserAvatar';
import { UserContactInfo } from './UserContactInfo';
import { UserProductionStats } from './UserProductionStats';
import { UserDates } from './UserDates';
import { UserActions } from './UserActions';
import { ROLE_LABELS, getFullName, shouldShowProduction } from './Config';

interface UserCardProps {
  user: UserListItem;
  onViewDetail: (user: UserListItem) => void;
  onToggleStatus?: (user: UserListItem) => void;
  onDelete?: (user: UserListItem) => void;
  canManage?: boolean;
  canDelete?: boolean;
}

export function UserCard({ user, onViewDetail, onToggleStatus, onDelete, canManage, canDelete }: UserCardProps) {
  const fullName = getFullName(user);
  const role = user.role ?? 'USER';

  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-2xl border border-border shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-border-input hover:shadow-md ${user.enabled ? 'bg-surface-card' : 'bg-surface-secondary'}`}
    >
      {/* INFORMACIÓN PRINCIPAL */}
      <div className="flex-1 p-4">
        {/* IDENTIDAD */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <UserAvatar user={user} />
            <div className="min-w-0">
              <h3 className="truncate text-sm font-bold text-content transition-colors group-hover:underline" title={fullName}>
                {fullName}
              </h3>
              <p className="mt-0.5 truncate text-xs text-content-secondary" title={user.email}>
                {user.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <RoleBadge user={user} size="xs" label={ROLE_LABELS[role] ?? role} />
            <StatusBadge user={user} size="xs" />
          </div>
        </div>

        {/* CONTACTO */}
        <UserContactInfo user={user} />

        {/* MÉTRICAS */}
        {shouldShowProduction(user) && <UserProductionStats user={user} />}
      </div>

      {/* FECHAS */}
      <UserDates user={user} />

      {/* ACCIONES */}
      <UserActions
        user={user}
        onViewDetail={onViewDetail}
        onToggleStatus={onToggleStatus}
        onDelete={onDelete}
        canManage={canManage}
        canDelete={canDelete}
      />
    </article>
  );
}
