import {
  exportToModernExcel,
  type ModernExcelColumn,
  type ModernExcelStatusTone,
} from '@/utils/modernExcelExport';
import { type Complaint, STATUS_META } from './types';

function statusTone(estado: string): ModernExcelStatusTone {
  if (estado === 'RESPONDIDO' || estado === 'CERRADO') return 'success';
  if (estado === 'EN_REVISION') return 'info';
  return 'warning';
}

const COLUMNS: ModernExcelColumn<Complaint>[] = [
  { header: 'N°', type: 'integer', width: 7, value: (_c, idx?: number) => (idx ?? 0) + 1, totalLabel: 'TOTAL' },
  { header: 'Código Folio', width: 19, value: (c) => c.codigoReclamo },
  { header: 'Fecha', type: 'date', width: 14, value: (c) => c.fechaRegistro },
  { header: 'Hora', width: 10, value: (c) => (c.horaRegistro ? c.horaRegistro.slice(0, 5) : '—') },
  {
    header: 'Clasificación',
    type: 'status',
    width: 14,
    value: (c) => (c.tipoReclamo === 'RECLAMO' ? 'Reclamo' : 'Queja'),
    statusTone: (_v, c) => (c.tipoReclamo === 'RECLAMO' ? 'danger' : 'warning'),
  },
  {
    header: 'Estado',
    type: 'status',
    width: 15,
    value: (c) => STATUS_META[c.estado]?.label ?? c.estado,
    statusTone: (_v, c) => statusTone(c.estado),
  },
  { header: 'Consumidor', width: 24, value: (c) => c.nombre },
  { header: 'DNI / CE', width: 14, value: (c) => c.dniCe },
  { header: 'Correo Electrónico', width: 26, value: (c) => c.correo },
  { header: 'Teléfono', width: 15, value: (c) => c.telefono || '—' },
  { header: 'Domicilio', width: 28, value: (c) => c.domicilio || '—' },
  { header: 'Bien Contratado', width: 16, value: (c) => (c.tipoBien === 'PRODUCTO' ? 'Producto' : 'Servicio') },
  { header: 'Monto Reclamado', type: 'currency', currency: 'S/', width: 18, value: (c) => c.montoReclamado ?? 0, total: true },
  { header: 'Detalle de Reclamación', width: 42, value: (c) => c.detalleReclamacion },
  { header: 'Pedido del Consumidor', width: 38, value: (c) => c.pedidoConsumidor },
  { header: 'Respuesta Oficial', width: 38, value: (c) => c.respuesta || 'Pendiente de respuesta' },
];

export async function exportReclamosExcel(
  complaints: Complaint[],
  filters?: Record<string, unknown>
): Promise<void> {
  if (complaints.length === 0) return;
  const numbered = complaints.map((item, i) => ({ ...item, _rowIndex: i }));
  const cols = COLUMNS.map((col, idx) =>
    idx === 0 ? { ...col, value: (r: Complaint & { _rowIndex: number }) => r._rowIndex + 1 } : col
  );
  await exportToModernExcel({
    title: 'Libro de Reclamaciones Virtual (Indecopi) — LOPEZ SOFTWARE SOLUTIONS E.I.R.L.',
    fileName: `libro-reclamaciones_${new Date().toISOString().slice(0, 10)}`,
    sheetName: 'Libro de Reclamaciones',
    rows: numbered,
    columns: cols,
    filters,
  });
}
