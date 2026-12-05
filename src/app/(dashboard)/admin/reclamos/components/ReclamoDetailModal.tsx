'use client';

import React, { useState } from 'react';
import { CheckCircle2, Eye, MessageSquare, ShieldCheck, X } from 'lucide-react';
import { type Complaint, STATUS_META } from './types';

interface ReclamoDetailModalProps {
  selected: Complaint | null;
  onClose: () => void;
  updating: boolean;
  onUpdateStatus: (status: string, respuesta?: string) => Promise<void>;
}

export function ReclamoDetailModal({ selected, onClose, updating, onUpdateStatus }: ReclamoDetailModalProps) {
  const [responderMode, setResponderMode] = useState(false);
  const [respuesta, setRespuesta] = useState('');

  if (!selected) return null;
  const st = STATUS_META[selected.estado] ?? STATUS_META.PENDIENTE;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm" onClick={() => { onClose(); setResponderMode(false); setRespuesta(''); }}>
      <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-teal-100 bg-gradient-to-r from-teal-50 to-cyan-50/60 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#0f2e3a] p-2 text-white"><ShieldCheck className="h-5 w-5" /></div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-extrabold text-slate-900">{selected.codigoReclamo}</h2>
                <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${st.badge}`}><span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />{st.label}</span>
              </div>
              <p className="text-xs text-slate-500">Registrado el {new Date(selected.fechaRegistro).toLocaleDateString('es-PE')}</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-white/70"><X className="h-5 w-5" /></button>
        </div>

        <div className="space-y-4 p-5 text-xs">
          <div className="grid grid-cols-1 gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 sm:grid-cols-2">
            <div><span className="text-slate-400">Consumidor:</span> <strong className="text-slate-800">{selected.nombre}</strong></div>
            <div><span className="text-slate-400">DNI / CE:</span> <strong className="text-slate-800">{selected.dniCe}</strong></div>
            <div><span className="text-slate-400">Teléfono:</span> <strong className="text-slate-800">{selected.telefono || '—'}</strong></div>
            <div><span className="text-slate-400">Correo:</span> <strong className="text-slate-800">{selected.correo}</strong></div>
            <div className="sm:col-span-2"><span className="text-slate-400">Domicilio:</span> <strong className="text-slate-800">{selected.domicilio}</strong></div>
          </div>

          <div className="grid grid-cols-1 gap-2 rounded-xl border border-slate-100 bg-white p-3.5 sm:grid-cols-3">
            <div><span className="text-slate-400">Clasificación:</span> <strong className="text-slate-800">{selected.tipoReclamo}</strong></div>
            <div><span className="text-slate-400">Bien:</span> <strong className="text-slate-800">{selected.tipoBien}</strong></div>
            <div><span className="text-slate-400">Monto:</span> <strong className="text-slate-800">{selected.montoReclamado ? `S/ ${Number(selected.montoReclamado).toFixed(2)}` : '—'}</strong></div>
            <div className="sm:col-span-3"><span className="text-slate-400">Descripción del bien:</span> <span className="font-medium text-slate-800">{selected.descripcionBien}</span></div>
          </div>

          <div className="space-y-2.5">
            <div><p className="mb-1 font-bold text-slate-700">Detalle de la reclamación</p><p className="rounded-xl border border-slate-100 bg-slate-50 p-3 leading-relaxed text-slate-700">{selected.detalleReclamacion}</p></div>
            <div><p className="mb-1 font-bold text-slate-700">Pedido del consumidor</p><p className="rounded-xl border border-slate-100 bg-slate-50 p-3 leading-relaxed text-slate-700">{selected.pedidoConsumidor}</p></div>
          </div>

          {selected.respuesta && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
              <p className="font-bold text-emerald-900">Respuesta oficial registrada</p>
              <p className="mt-1 text-slate-800">{selected.respuesta}</p>
            </div>
          )}

          <div className="border-t border-slate-100 pt-4">
            {responderMode ? (
              <div className="space-y-3">
                <textarea rows={3} value={respuesta} onChange={(e) => setRespuesta(e.target.value)} placeholder="Redacte la respuesta oficial para el consumidor..." className="w-full rounded-xl border border-slate-200 p-3 text-xs outline-none focus:border-teal-600" />
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => { setResponderMode(false); setRespuesta(''); }} className="rounded-xl border border-slate-200 px-3.5 py-2 font-semibold text-slate-600">Cancelar</button>
                  <button type="button" disabled={updating || !respuesta.trim()} onClick={async () => { await onUpdateStatus('RESPONDIDO', respuesta); setResponderMode(false); setRespuesta(''); }} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"><CheckCircle2 className="h-3.5 w-3.5" /> {updating ? 'Guardando...' : 'Enviar Respuesta'}</button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap justify-end gap-2">
                {selected.estado === 'PENDIENTE' && <button disabled={updating} onClick={() => onUpdateStatus('EN_REVISION')} className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 font-semibold text-white hover:bg-sky-700"><Eye className="h-3.5 w-3.5" /> Marcar en Revisión</button>}
                {(selected.estado === 'PENDIENTE' || selected.estado === 'EN_REVISION') && <button onClick={() => setResponderMode(true)} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 font-semibold text-white hover:bg-emerald-700"><MessageSquare className="h-3.5 w-3.5" /> Responder</button>}
                {selected.estado !== 'CERRADO' && <button disabled={updating} onClick={() => onUpdateStatus('CERRADO')} className="rounded-xl bg-slate-700 px-3.5 py-2 font-semibold text-white hover:bg-slate-800">Cerrar Caso</button>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
