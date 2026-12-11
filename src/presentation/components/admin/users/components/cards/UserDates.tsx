'use client';

import { CalendarDays, Clock3 } from 'lucide-react';
import { formatRegistered, formatLastAccess } from './Config';

interface UserDatesProps {
  user: {
    createdAt?: string | Date | null;
    lastLoginAt?: string | Date | null;
  };
}

export function UserDates({ user }: UserDatesProps) {
  return (
    <div className="mt-2 grid grid-cols-2 gap-2 border-t border-border bg-surface-secondary px-4 py-2">
      <div className="min-w-0">
        <div className="mb-1 flex items-center gap-1.5 text-content-secondary">
          <CalendarDays className="h-3 w-3" aria-hidden="true" />
          <span className="text-[10px] font-medium uppercase tracking-wide">Registro</span>
        </div>
        <p className="truncate text-xs font-medium text-content-secondary">
          {formatRegistered(user.createdAt)}
        </p>
      </div>

      <div className="min-w-0">
        <div className="mb-1 flex items-center gap-1.5 text-content-secondary">
          <Clock3 className="h-3 w-3" aria-hidden="true" />
          <span className="text-[10px] font-medium uppercase tracking-wide">Último acceso</span>
        </div>
        <p className="truncate text-xs font-medium text-content-secondary">
          {formatLastAccess(user.lastLoginAt)}
        </p>
      </div>
    </div>
  );
}
