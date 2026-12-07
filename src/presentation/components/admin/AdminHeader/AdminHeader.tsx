'use client';

import Link from 'next/link';
import {
  DollarSign,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

import { AdminSearch } from './AdminSearch';
import { AdminCreateMenu } from './AdminCreateMenu';
import { AdminProfileMenu } from './AdminProfileMenu';
import { AdminNotificationsMenu } from './AdminNotificationsMenu';
import { AdminCurrencySwitch } from './AdminCurrencySwitch';

interface AdminHeaderProps {
  onToggleSidebar?: () => void;
  sidebarCollapsed?: boolean;
}

export function AdminHeader({
  onToggleSidebar,
  sidebarCollapsed = false,
}: AdminHeaderProps) {
  return (
    <header
      className="
        sticky top-0 z-50
        flex h-16 items-center justify-between
        border-b border-[var(--border-admin-sidebar)]
        bg-[var(--bg-admin-sidebar)]
        px-3 text-[var(--text-admin-sidebar)]
        shadow-[0_2px_12px_rgba(0,0,0,0.12)]
        sm:px-5
        lg:px-6
      "
    >
      <div className="flex shrink-0 items-center gap-3 sm:gap-5">
        {onToggleSidebar && (
          <>
            <button
              type="button"
              onClick={onToggleSidebar}
              className="
                flex h-10 w-10 shrink-0 items-center justify-center
                rounded-xl text-[var(--text-admin-sidebar-muted)]
                transition-colors
                hover:bg-[var(--bg-admin-sidebar-hover)] hover:text-[var(--text-admin-sidebar)]
                focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-[var(--color-admin-accent)]
                md:hidden
              "
              aria-label="Abrir menú de navegación"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onToggleSidebar}
              className="
                hidden h-10 w-10 shrink-0 items-center justify-center
                rounded-xl text-[var(--text-admin-sidebar-muted)]
                transition-colors
                hover:bg-[var(--bg-admin-sidebar-hover)] hover:text-[var(--text-admin-sidebar)]
                focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-[var(--color-admin-accent)]
                md:flex
              "
              aria-label={sidebarCollapsed ? 'Expandir barra lateral' : 'Contraer barra lateral'}
              aria-pressed={sidebarCollapsed}
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="h-5 w-5" aria-hidden="true" />
              ) : (
                <PanelLeftClose className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </>
        )}

        <Link
          href="/admin"
          className="hidden shrink-0 items-center transition-opacity hover:opacity-80 sm:flex"
          aria-label="Ir al panel administrativo"
        >
          <img
            src="/assets/images/logo_s.svg"
            alt="TIYUY"
            className="h-14 w-auto object-contain"
          />
        </Link>
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-end px-1 sm:justify-center sm:px-4">
        <AdminSearch />
      </div>

      <div className="ml-2 flex shrink-0 items-center gap-1.5 sm:ml-4 sm:gap-2">
        <AdminCreateMenu />

        <AdminCurrencySwitch />
        <AdminNotificationsMenu />

        <Link
          href="/admin/finance"
          className="
            hidden h-10 w-10 items-center justify-center
            rounded-xl text-[var(--text-admin-sidebar-muted)]
            transition-colors
            hover:bg-[var(--bg-admin-sidebar-hover)] hover:text-[var(--text-admin-sidebar)]
            focus-visible:outline-none
            focus-visible:ring-2 focus-visible:ring-[var(--color-admin-accent)]
            sm:flex
          "
          aria-label="Ir a finanzas"
        >
          <DollarSign className="h-5 w-5" aria-hidden="true" />
        </Link>

        <AdminProfileMenu />
      </div>
    </header>
  );
}