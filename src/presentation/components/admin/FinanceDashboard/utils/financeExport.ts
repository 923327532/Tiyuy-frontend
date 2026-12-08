/**
 * Exportación Excel del módulo Finanzas.
 * Usa el mismo generador corporativo que Agentes/Campañas/Proyectos.
 */

import type { Transaction } from '@/core/domain/entities/admin/finance';
import {
  exportToModernExcel,
  type ModernExcelColumn,
  type ModernExcelStatusTone,
} from '@/utils/modernExcelExport';

const TYPE_LABELS: Record<string, string> = {
  PAYMENT: 'Pago',
  REFUND: 'Reembolso',
  CREDIT: 'Crédito',
};

const STATUS_LABELS: Record<string, string> = {
  COMPLETED: 'Completado',
  PENDING: 'Pendiente',
  FAILED: 'Fallido',
};

function statusTone(status: string): ModernExcelStatusTone | undefined {
  if (status === 'COMPLETED') return 'success';
  if (status === 'PENDING') return 'warning';
  if (status === 'FAILED') return 'danger';
  return 'neutral';
}

const COLUMNS: ModernExcelColumn<Transaction>[] = [
  { header: 'ID', type: 'integer', value: (t) => t.id, totalLabel: 'TOTAL' },
  { header: 'Usuario', value: (t) => t.userEmail || 'Sin usuario' },
  { header: 'Tipo', value: (t) => TYPE_LABELS[t.type] ?? t.type },
  { header: 'Descripción', value: (t) => t.description || '' },
  { header: 'Monto', type: 'currency', currency: 'S/', value: (t) => t.amount, total: true },
  {
    header: 'Estado',
    type: 'status',
    value: (t) => STATUS_LABELS[t.status] ?? t.status,
    statusTone: (_value, t) => statusTone(t.status),
  },
  { header: 'Método de pago', value: (t) => t.paymentMethod || '—' },
  { header: 'Fecha', type: 'date', value: (t) => t.createdAt },
];

export function exportFinanceExcel(
  transactions: Transaction[],
  filters?: Record<string, unknown>
): void {
  if (transactions.length === 0) return;
  void exportToModernExcel({
    title: 'Reporte de Finanzas — TIYUY',
    fileName: `finanzas_${new Date().toISOString().slice(0, 10)}`,
    sheetName: 'Transacciones',
    rows: transactions,
    columns: COLUMNS,
    filters,
  });
}
