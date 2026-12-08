'use client';


import { useCurrency } from '@/presentation/context/CurrencyContext';
import type { Transaction } from '@/core/domain/entities/admin/finance';
import { Badge } from '@/presentation/components/ui/Badge';
import { DataTable, type Column } from '@/presentation/components/ui/DataTable';
import { formatCurrencyExact } from '../../config/finance.config';
import '../../components/styles/finance-table.css';

interface Props {
  transactions: Transaction[];
  isLoading?: boolean;
}

type BadgeVariant = 'success' | 'warning' | 'danger' | 'neutral' | 'info';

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

function statusVariant(status: string): BadgeVariant {
  if (status === 'COMPLETED') return 'success';
  if (status === 'PENDING') return 'warning';
  if (status === 'FAILED') return 'danger';
  return 'neutral';
}

function initials(email: string): string {
  const clean = (email || 'TX').trim();
  return clean.slice(0, 2);
}

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('es-PE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function FinanceTable({ transactions, isLoading }: Props) {
  useCurrency();
  const columns: Column<Transaction>[] = [
    {
      key: 'userEmail',
      label: 'Usuario',
      width: '240px',
      render: (_value, transaction) => (
        <div className="finance-identity">
          <div className="finance-identity__thumb">
            <span className="finance-identity__fallback">{initials(transaction.userEmail)}</span>
          </div>
          <div className="finance-identity__info">
            <span className="finance-cell-primary" title={transaction.userEmail}>
              {transaction.userEmail || 'Sin usuario'}
            </span>
            <span className="finance-cell-secondary" title={transaction.description}>
              {transaction.description || 'Transacción'}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: 'type',
      label: 'Tipo',
      width: '120px',
      render: (value) => (
        <Badge variant="info" size="sm" className="whitespace-nowrap inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
          {TYPE_LABELS[String(value)] || String(value)}
        </Badge>
      ),
    },
    {
      key: 'amount',
      label: 'Monto',
      width: '130px',
      align: 'right',
      render: (value, transaction) => (
        <span
          className={`finance-cell-amount ${transaction.type === 'REFUND' ? 'finance-cell-amount--refund' : ''}`}
        >
          {transaction.type === 'REFUND' ? '-' : '+'}
          {formatCurrencyExact(Number(value ?? 0))}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Estado',
      width: '140px',
      render: (value) => (
        <Badge variant={statusVariant(String(value))} size="sm" className="whitespace-nowrap inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
          {STATUS_LABELS[String(value)] || String(value)}
        </Badge>
      ),
    },
    {
      key: 'paymentMethod',
      label: 'Método',
      width: '150px',
      render: (value) => (
        <span className="finance-cell-secondary" title={String(value ?? '—')}>
          {value ? String(value) : '—'}
        </span>
      ),
    },
    {
      key: 'createdAt',
      label: 'Fecha',
      width: '130px',
      render: (value) => (
        <span className="finance-cell-secondary tabular-nums">{formatDate(String(value))}</span>
      ),
    },
  ];

  return (
    <DataTable
      data={transactions}
      columns={columns}
      rowKey="id"
      isLoading={isLoading}
      striped
      hoverable
      emptyMessage="No se encontraron transacciones"
      className="finance-table__container"
    />
  );
}
