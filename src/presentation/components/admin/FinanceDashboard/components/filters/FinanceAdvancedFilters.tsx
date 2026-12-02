'use client';

import { Check, X } from 'lucide-react';
import '@/presentation/components/admin/agents/styles/AgentAdvancedFilters.css';

interface AdvancedFilters {
  dateFrom: string;
  dateTo: string;
  minAmount: string;
  maxAmount: string;
  paymentMethod: string;
}

interface Props {
  filters: AdvancedFilters;
  onChange: (field: keyof AdvancedFilters, value: string) => void;
  onApply: () => void;
  onClear: () => void;
  onClose: () => void;
}

const PAYMENT_METHODS = [
  { value: '', label: 'Todos los métodos' },
  { value: 'CREDIT_CARD', label: 'Tarjeta de crédito' },
  { value: 'DEBIT_CARD', label: 'Tarjeta de débito' },
  { value: 'BANK_TRANSFER', label: 'Transferencia bancaria' },
  { value: 'YAPE', label: 'Yape' },
  { value: 'PLIN', label: 'Plin' },
  { value: 'CASH', label: 'Efectivo' },
];

export function FinanceAdvancedFilters({ filters, onChange, onApply, onClear, onClose }: Props) {
  return (
    <section className="agent-advanced-filters" aria-label="Filtros avanzados de transacciones">
      <header className="agent-advanced-filters__header">
        <div className="agent-advanced-filters__title">
          <h3>Filtros Avanzados</h3>
        </div>
        <button
          type="button"
          className="agent-advanced-filters__close"
          onClick={onClose}
          aria-label="Cerrar filtros avanzados"
        >
          <X aria-hidden="true" />
        </button>
      </header>

      <div className="agent-advanced-filters__grid">
        <label className="agent-advanced-filters__field">
          <span className="agent-advanced-filters__label">Fecha desde</span>
          <input
            type="date"
            className="users-filters__input"
            value={filters.dateFrom}
            onChange={(e) => onChange('dateFrom', e.target.value)}
          />
        </label>

        <label className="agent-advanced-filters__field">
          <span className="agent-advanced-filters__label">Fecha hasta</span>
          <input
            type="date"
            className="users-filters__input"
            value={filters.dateTo}
            onChange={(e) => onChange('dateTo', e.target.value)}
          />
        </label>

        <label className="agent-advanced-filters__field">
          <span className="agent-advanced-filters__label">Monto mínimo (S/)</span>
          <input
            type="number"
            min="0"
            step="0.01"
            className="users-filters__input"
            value={filters.minAmount}
            onChange={(e) => onChange('minAmount', e.target.value)}
          />
        </label>

        <label className="agent-advanced-filters__field">
          <span className="agent-advanced-filters__label">Monto máximo (S/)</span>
          <input
            type="number"
            min="0"
            step="0.01"
            className="users-filters__input"
            value={filters.maxAmount}
            onChange={(e) => onChange('maxAmount', e.target.value)}
          />
        </label>

        <label className="agent-advanced-filters__field">
          <span className="agent-advanced-filters__label">Método de pago</span>
          <select
            className="users-filters__select"
            value={filters.paymentMethod}
            onChange={(e) => onChange('paymentMethod', e.target.value)}
          >
            {PAYMENT_METHODS.map((method) => (
              <option key={method.value} value={method.value}>{method.label}</option>
            ))}
          </select>
        </label>

        <div className="agent-advanced-filters__field">
          <span className="agent-advanced-filters__label" aria-hidden="true">&nbsp;</span>
          <button type="button" className="agent-advanced-filters__apply" onClick={onApply}>
            <Check aria-hidden="true" />
            Aplicar filtros
          </button>
        </div>
      </div>

      <footer className="agent-advanced-filters__footer">
        <button type="button" className="agent-advanced-filters__reset" onClick={onClear}>
          Limpiar filtros
        </button>
      </footer>
    </section>
  );
}
