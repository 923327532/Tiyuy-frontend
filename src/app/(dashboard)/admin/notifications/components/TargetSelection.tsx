'use client';

import { useState } from 'react';
import { Building2, Plus, Users, X } from 'lucide-react';
import { RecipientSearchBox } from './RecipientSearchBox';

interface TargetSelectionProps {
  newNotification: { sendToAll: boolean; roles: string[]; userIds: number[]; agencyIds: string[] };
  setNewNotification: React.Dispatch<React.SetStateAction<any>>;
  userSearch: any;
  agentSearch: any;
  toggleUserSelection: (userId: number) => void;
  toggleRoleSelection: (role: string) => void;
  toggleAgencySelection: (agencyRuc: string) => void;
}

const ROLES = [
  { id: 'USER', label: 'Usuarios' },
  { id: 'AGENT', label: 'Agentes' },
  { id: 'DEVELOPER', label: 'Inmobiliarias' },
  { id: 'ADMIN', label: 'Admins' },
];

export function TargetSelection({
  newNotification,
  setNewNotification,
  userSearch,
  agentSearch,
  toggleUserSelection,
  toggleRoleSelection,
  toggleAgencySelection,
}: TargetSelectionProps) {
  const [rucInput, setRucInput] = useState('');

  const addRuc = () => {
    if (!rucInput.trim()) return;
    toggleAgencySelection(rucInput.trim());
    setRucInput('');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
          <Users className="h-3.5 w-3.5 text-teal-700" /> Destinatarios
        </span>
      </div>

      <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 transition hover:bg-slate-100/70">
        <div>
          <p className="text-xs font-semibold text-slate-800">Todos los usuarios registrados</p>
          <p className="text-[11px] text-slate-500">Difusión global a toda la plataforma</p>
        </div>
        <input
          type="checkbox"
          checked={newNotification.sendToAll}
          onChange={(e) =>
            setNewNotification((prev: any) => ({
              ...prev,
              sendToAll: e.target.checked,
              roles: e.target.checked ? [] : prev.roles,
              userIds: e.target.checked ? [] : prev.userIds,
            }))
          }
          className="h-4 w-4 rounded border-slate-300 text-[#0f2e3a] focus:ring-teal-600"
        />
      </label>

      {!newNotification.sendToAll && (
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-xs font-semibold text-slate-700">Filtrar por Rol</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
              {ROLES.map((r) => {
                const active = newNotification.roles.includes(r.id);
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => toggleRoleSelection(r.id)}
                    className={`rounded-xl px-3 py-2 text-left text-xs font-semibold transition-all ${
                      active
                        ? 'bg-[#0f2e3a] text-white shadow-2xs'
                        : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>
          </div>

          <RecipientSearchBox
            label="Usuarios específicos"
            placeholder="Nombre, email o DNI..."
            emptyResult="No se encontraron usuarios"
            search={userSearch}
            selectedIds={newNotification.userIds}
            onToggle={toggleUserSelection}
          />

          <RecipientSearchBox
            label="Agentes específicos"
            placeholder="Buscar agente por nombre o DNI..."
            emptyResult="No se encontraron agentes"
            roleFilter="AGENT"
            search={agentSearch}
            selectedIds={newNotification.userIds}
            onToggle={toggleUserSelection}
          />

          <div className="space-y-1.5">
            <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Building2 className="h-3.5 w-3.5 text-slate-400" /> Por Inmobiliaria (RUC)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={rucInput}
                onChange={(e) => setRucInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addRuc())}
                placeholder="Ej: 20601234567"
                className="h-9 min-w-0 flex-1 rounded-xl border border-slate-200/90 bg-white px-3 text-xs text-slate-800 shadow-2xs placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 focus:outline-none"
              />
              <button
                type="button"
                onClick={addRuc}
                className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl bg-[#0f2e3a] px-3.5 text-xs font-semibold text-white transition hover:bg-[#164e63]"
              >
                <Plus className="h-3.5 w-3.5" /> Agregar
              </button>
            </div>
            {newNotification.agencyIds.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {newNotification.agencyIds.map((ruc) => (
                  <span key={ruc} className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800 ring-1 ring-teal-200/70">
                    RUC: {ruc}
                    <button type="button" onClick={() => toggleAgencySelection(ruc)} className="text-teal-600 hover:text-teal-900">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
