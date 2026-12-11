'use client';

import { getInitials, getFullName } from './Config';

interface UserAvatarProps {
  user: {
    id: number;
    profilePhotoUrl?: string | null;
    enabled: boolean;
    firstName?: string | null;
    lastName?: string | null;
    email: string;
  };
}

export function UserAvatar({ user }: UserAvatarProps) {
  const fullName = getFullName(user);

  return (
    <div className="relative shrink-0">
      {user.profilePhotoUrl ? (
        <img
          src={user.profilePhotoUrl}
          alt={`Fotografía de ${fullName}`}
          loading="lazy"
          decoding="async"
          className={`h-12 w-12 rounded-xl object-cover ring-1 ring-[color:var(--border-color)] ${!user.enabled ? 'grayscale opacity-60' : ''}`}
        />
      ) : (
        <div
          aria-label={`Iniciales de ${fullName}`}
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--admin-metric-total-soft)] text-sm font-bold text-[color:var(--admin-metric-total-text)] ring-1 ring-[color:var(--border-color)]"
        >
          {getInitials(user)}
        </div>
      )}

      <span
        className={`absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-[color:var(--bg-card)] ${user.enabled ? 'bg-[var(--admin-metric-active-accent)]' : 'bg-surface-tertiary'}`}
        aria-label={user.enabled ? 'Cuenta activa' : 'Cuenta suspendida'}
      />
    </div>
  );
}