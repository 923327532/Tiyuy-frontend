export interface Complaint {
  id: number;
  codigoReclamo: string;
  fechaRegistro: string;
  horaRegistro: string;
  nombre: string;
  domicilio: string;
  dniCe: string;
  telefono: string;
  correo: string;
  tipoBien: string;
  montoReclamado: number | null;
  descripcionBien: string;
  tipoReclamo: string;
  detalleReclamacion: string;
  pedidoConsumidor: string;
  estado: string;
  respuesta: string | null;
  fechaRespuesta: string | null;
  respondidoPorNombre: string | null;
  createdAt: string;
}

export const STATUS_OPTIONS = [
  { value: '', label: 'Estados' },
  { value: 'PENDIENTE', label: 'Pendiente', dot: 'bg-amber-500' },
  { value: 'EN_REVISION', label: 'En Revisión', dot: 'bg-sky-500' },
  { value: 'RESPONDIDO', label: 'Respondido', dot: 'bg-emerald-500' },
  { value: 'CERRADO', label: 'Cerrado', dot: 'bg-slate-400' },
];

export const STATUS_META: Record<string, { label: string; badge: string; dot: string }> = {
  PENDIENTE: { label: 'Pendiente', badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/70', dot: 'bg-amber-500' },
  EN_REVISION: { label: 'En Revisión', badge: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200/70', dot: 'bg-sky-500' },
  RESPONDIDO: { label: 'Respondido', badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70', dot: 'bg-emerald-500' },
  CERRADO: { label: 'Cerrado', badge: 'bg-slate-100 text-slate-600 ring-1 ring-slate-200/80', dot: 'bg-slate-400' },
};
