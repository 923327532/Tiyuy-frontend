'use client';

export const STATUS_CONFIG: Record<string, { label: string; className: string }> = {
  ACTIVE: {
    label: 'Activo',
    className: 'bg-[var(--admin-metric-active-soft)] text-[color:var(--admin-metric-active-text)] ring-[color:color-mix(in_srgb,var(--admin-metric-active-accent)_20%,transparent)]',
  },
  PUBLISHED: {
    label: 'Publicado',
    className: 'bg-[var(--admin-metric-active-soft)] text-[color:var(--admin-metric-active-text)] ring-[color:color-mix(in_srgb,var(--admin-metric-active-accent)_20%,transparent)]',
  },
  PENDING: {
    label: 'En revisión',
    className: 'bg-[var(--admin-metric-pending-soft)] text-[color:var(--admin-metric-pending-text)] ring-[color:color-mix(in_srgb,var(--admin-metric-pending-accent)_20%,transparent)]',
  },
  COMPLETED: {
    label: 'Completado',
    className: 'bg-[var(--admin-metric-total-soft)] text-[color:var(--admin-metric-total-text)] ring-[color:color-mix(in_srgb,var(--admin-metric-total-accent)_20%,transparent)]',
  },
  PAUSED: {
    label: 'Pausado',
    className: 'bg-surface-tertiary text-content-secondary ring-[color:color-mix(in_srgb,var(--input-border)_20%,transparent)]',
  },
  DRAFT: {
    label: 'Borrador',
    className: 'bg-surface-tertiary text-content-secondary ring-[color:color-mix(in_srgb,var(--input-border)_20%,transparent)]',
  },
  REJECTED: {
    label: 'Rechazado',
    className: 'bg-[var(--admin-metric-danger-soft)] text-[color:var(--admin-metric-danger-text)] ring-[color:color-mix(in_srgb,var(--admin-metric-danger-accent)_20%,transparent)]',
  },
  SUSPENDED: {
    label: 'Suspendido',
    className: 'bg-[var(--admin-metric-danger-soft)] text-[color:var(--admin-metric-danger-text)] ring-[color:color-mix(in_srgb,var(--admin-metric-danger-accent)_20%,transparent)]',
  },
  CANCELLED: {
    label: 'Cancelado',
    className: 'bg-[var(--admin-metric-danger-soft)] text-[color:var(--admin-metric-danger-text)] ring-[color:color-mix(in_srgb,var(--admin-metric-danger-accent)_20%,transparent)]',
  },
};

export const DEFAULT_STATUS = {
  label: 'Sin estado',
  className: 'bg-surface-tertiary text-content-secondary ring-[color:color-mix(in_srgb,var(--input-border)_20%,transparent)]',
};

export const PHASE_CONFIG: Record<
  'PLANNING' | 'CONSTRUCTION' | 'PRE_SALE' | 'SALE' | 'COMPLETED',
  { label: string; className: string }
> = {
  PLANNING: { label: 'Planificación', className: 'bg-surface-tertiary text-content' },
  CONSTRUCTION: { label: 'En construcción', className: 'bg-[var(--admin-metric-total-soft)] text-[color:var(--admin-metric-total-text)]' },
  PRE_SALE: { label: 'Preventa', className: 'bg-[var(--bg-admin-sidebar)] text-[color:var(--text-admin-sidebar)]' },
  SALE: { label: 'En venta', className: 'bg-[var(--admin-metric-active-soft)] text-[color:var(--admin-metric-active-text)]' },
  COMPLETED: { label: 'Completado', className: 'bg-[var(--admin-metric-active-soft)] text-[color:var(--admin-metric-active-text)]' },
};