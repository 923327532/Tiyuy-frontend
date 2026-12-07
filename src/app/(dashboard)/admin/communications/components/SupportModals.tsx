'use client';

import React, { useState } from 'react';
import { Bell, Send, ShieldAlert, X } from 'lucide-react';
import { SupportTicket, TicketStatus } from '@/core/domain/entities/Admin';

interface SupportModalsProps {
  detailModal: SupportTicket | null;
  onCloseDetail: () => void;
  onUpdateStatus: (ticketId: number, status: TicketStatus, adminNotes: string) => Promise<void>;
  notifyModal: SupportTicket | null;
  onCloseNotify: () => void;
  onNotify: (ticketId: number, data: { subject: string; message: string; sendEmail: boolean; sendInApp: boolean }) => Promise<void>;
  isPending?: boolean;
}

const STATUS_ACTIONS: { key: TicketStatus; label: string }[] = [
  { key: 'OPEN', label: 'Abierta' },
  { key: 'IN_PROGRESS', label: 'En Progreso' },
  { key: 'RESOLVED', label: 'Resuelta' },
  { key: 'CLOSED', label: 'Cerrada' },
];

export function SupportModals({ detailModal, onCloseDetail, onUpdateStatus, notifyModal, onCloseNotify, onNotify, isPending }: SupportModalsProps) {
  const [notes, setNotes] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sendEmail, setSendEmail] = useState(true);
  const [sendInApp, setSendInApp] = useState(true);

  if (!detailModal && !notifyModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm" onClick={() => { onCloseDetail(); onCloseNotify(); }}>
      {detailModal && (
        <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-between border-b border-teal-100 bg-gradient-to-r from-teal-50 to-teal-100/50 p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-teal-600 p-2 text-white"><ShieldAlert className="h-5 w-5" /></div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Incidencia #{detailModal.id} — {detailModal.subject}</h3>
                <p className="text-xs text-slate-500">{detailModal.userName || detailModal.guestName}</p>
              </div>
            </div>
            <button onClick={onCloseDetail} className="rounded-lg p-1 text-slate-400 hover:bg-white/60"><X className="h-5 w-5" /></button>
          </div>
          <div className="space-y-4 p-5">
            <p className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600">{detailModal.description}</p>
            <textarea rows={2} defaultValue={detailModal.adminNotes || ''} onChange={(e) => setNotes(e.target.value)} placeholder="Notas internas del administrador..." className="w-full rounded-xl border border-slate-200 p-2.5 text-xs outline-none focus:border-teal-600" />
            <div className="grid grid-cols-2 gap-2">
              {STATUS_ACTIONS.map((st) => (
                <button key={st.key} onClick={() => onUpdateStatus(detailModal.id, st.key, notes || detailModal.adminNotes || '')} className={`rounded-xl border py-2 text-xs font-semibold transition-colors ${detailModal.status === st.key ? 'border-[#0f2e3a] bg-[#0f2e3a] text-white' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}>{st.label}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      {notifyModal && (
        <form onSubmit={async (e) => { e.preventDefault(); await onNotify(notifyModal.id, { subject: subject || `Incidencia #${notifyModal.id}`, message, sendEmail, sendInApp: Boolean(notifyModal.userId && sendInApp) }); }} className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-between border-b border-cyan-100 bg-gradient-to-r from-cyan-50 to-teal-50 p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-cyan-600 p-2 text-white"><Bell className="h-5 w-5" /></div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Notificar a {notifyModal.userName || notifyModal.guestName}</h3>
                <p className="text-xs text-slate-500">{notifyModal.userEmail || notifyModal.guestEmail}</p>
              </div>
            </div>
            <button type="button" onClick={onCloseNotify} className="rounded-lg p-1 text-slate-400 hover:bg-white/60"><X className="h-5 w-5" /></button>
          </div>
          <div className="space-y-3 p-5">
            <input required defaultValue={`Actualización Incidencia #${notifyModal.id}: ${notifyModal.subject}`} onChange={(e) => setSubject(e.target.value)} className="w-full rounded-xl border border-slate-200 p-2.5 text-xs outline-none focus:border-teal-600" placeholder="Asunto" />
            <textarea required rows={3} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full rounded-xl border border-slate-200 p-2.5 text-xs outline-none focus:border-teal-600" placeholder="Escribe la respuesta para el usuario..." />
            <div className="flex gap-4 text-xs text-slate-600">
              <label className="flex items-center gap-2"><input type="checkbox" checked={sendEmail} onChange={(e) => setSendEmail(e.target.checked)} className="rounded text-teal-600" /> Enviar por Correo</label>
              {notifyModal.userId && <label className="flex items-center gap-2"><input type="checkbox" checked={sendInApp} onChange={(e) => setSendInApp(e.target.checked)} className="rounded text-teal-600" /> Notificar en la App</label>}
            </div>
            <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
              <button type="button" onClick={onCloseNotify} className="rounded-xl bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700">Cancelar</button>
              <button type="submit" disabled={isPending} className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f2e3a] px-4 py-2 text-xs font-semibold text-white"><Send className="h-3.5 w-3.5" /><span>{isPending ? 'Enviando...' : 'Enviar'}</span></button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
