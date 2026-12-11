'use client';

import { LayoutGrid, List } from 'lucide-react';
import type { ViewMode } from '@/presentation/components/admin/users/types/users.types';

interface UsersViewToggleProps {
  value: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export function UsersViewToggle({ value, onChange }: UsersViewToggleProps) {
  return (
    <div className="flex items-center justify-end px-3 sm:px-6 py-2 border-b border-border bg-surface-secondary">
      <div className="flex items-center bg-surface-card rounded-lg border border-border p-0.5 shadow-sm">
        <button
          type="button"
          onClick={() => onChange('table')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
            value === 'table'
              ? 'bg-[var(--admin-metric-total-text)] text-[color:var(--text-on-brand)] shadow-sm'
              : 'text-content-secondary hover:text-content'
          }`}
          aria-pressed={value === 'table'}
        >
          <List className="w-3.5 h-3.5" aria-hidden="true" />
          Tabla
        </button>
        <button
          type="button"
          onClick={() => onChange('cards')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
            value === 'cards'
              ? 'bg-[var(--admin-metric-total-text)] text-[color:var(--text-on-brand)] shadow-sm'
              : 'text-content-secondary hover:text-content'
          }`}
          aria-pressed={value === 'cards'}
        >
          <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
          Tarjetas
        </button>
      </div>
    </div>
  );
}
