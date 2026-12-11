/** Etiquetas y estilos de rol compartidos por la tarjeta y el detalle de usuario. */

export const ROLE_LABELS: Record<string, string> = {
  SUPER_ADMIN: 'Super admin',
  ADMIN: 'Administrador',
  AGENT: 'Agente',
  DEVELOPER: 'Promotor',
  USER: 'Usuario',
};

export const ROLE_STYLES: Record<string, string> = {
  SUPER_ADMIN: 'bg-[var(--admin-metric-total-text)] text-[color:var(--text-on-brand)] ring-[color:var(--admin-metric-total-text)]',
  ADMIN: 'bg-[var(--admin-metric-total-text)] text-[color:var(--text-on-brand)] ring-[color:var(--admin-metric-total-text)]',
  AGENT: 'bg-[var(--admin-metric-total-soft)] text-[color:var(--admin-metric-total-text)] ring-[color:var(--admin-metric-total-accent)]',
  DEVELOPER: 'bg-[var(--admin-metric-total-soft)] text-[color:var(--admin-metric-total-text)] ring-[color:var(--admin-metric-total-accent)]',
  USER: 'bg-surface-tertiary text-content ring-[color:var(--border-color)]',
};