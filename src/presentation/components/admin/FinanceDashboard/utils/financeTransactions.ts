/**
 * Mapeo de pagos reales del backend al modelo Transaction del panel.
 */

import type { Transaction } from '@/core/domain/entities/admin/finance';

const STATUS_MAP: Record<string, Transaction['status']> = {
  SUCCESS: 'COMPLETED',
  COMPLETED: 'COMPLETED',
  PENDING: 'PENDING',
  FAILED: 'FAILED',
  CANCELLED: 'FAILED',
  REFUNDED: 'COMPLETED',
};

const REFERENCE_LABELS: Record<string, string> = {
  SUBSCRIPTION: 'Suscripción',
  WALLET_RECHARGE: 'Recarga de billetera',
  FEATURED_PROPERTY: 'Propiedad destacada',
};

function resolveType(rawStatus: string, reference: string): Transaction['type'] {
  if (rawStatus === 'REFUNDED') return 'REFUND';
  if (reference === 'WALLET_RECHARGE') return 'CREDIT';
  return 'PAYMENT';
}

function resolveDescription(row: Record<string, any>, reference: string): string {
  const description = String(row.descripcion ?? row.description ?? '').trim();
  if (description) return description;
  return REFERENCE_LABELS[reference] ?? 'Pago';
}

/** Convierte las filas de `GET /admin/reports/payments` en transacciones. */
export function mapPaymentRowsToTransactions(rows: Record<string, any>[]): Transaction[] {
  if (!Array.isArray(rows)) return [];

  return rows
    .map((row, index) => {
      const rawStatus = String(row.estado ?? row.status ?? '').toUpperCase();
      const reference = String(row.tipo_referencia ?? row.reference_type ?? '').toUpperCase();
      const amount = Number(row.monto ?? row.amount) || 0;

      return {
        id: Number(row.pago_id ?? row.id) || index + 1,
        userId: Number(row.user_id ?? row.userId) || 0,
        userEmail: String(row.email ?? row.userEmail ?? '—'),
        type: resolveType(rawStatus, reference),
        amount,
        currency: String(row.moneda ?? row.currency ?? 'PEN'),
        status: STATUS_MAP[rawStatus] ?? 'PENDING',
        description: resolveDescription(row, reference),
        paymentMethod: String(row.metodo_pago ?? row.paymentMethod ?? '—'),
        createdAt: String(row.fecha_creacion ?? row.createdAt ?? new Date().toISOString()),
      } satisfies Transaction;
    })
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
