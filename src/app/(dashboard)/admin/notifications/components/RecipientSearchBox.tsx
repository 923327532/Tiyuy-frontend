'use client';

import { Loader2, Search, UserCheck } from 'lucide-react';

interface SearchState {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  users: any[];
  isLoading: boolean;
  hasSearched: boolean;
}

interface RecipientSearchBoxProps {
  label: string;
  placeholder: string;
  emptyResult: string;
  roleFilter?: string;
  search: SearchState;
  selectedIds: number[];
  onToggle: (id: number) => void;
}

export function RecipientSearchBox({
  label,
  placeholder,
  emptyResult,
  roleFilter,
  search,
  selectedIds,
  onToggle,
}: RecipientSearchBoxProps) {
  const list = roleFilter ? search.users.filter((u) => u.role === roleFilter) : search.users;
  const showResults = search.isLoading || search.hasSearched || list.length > 0;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-slate-700">{label}</label>
        <span className="text-[11px] text-slate-400">Mín. 2 letras</span>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search.searchQuery}
          onChange={(e) => search.setSearchQuery(e.target.value)}
          placeholder={placeholder}
          className="h-9 w-full rounded-xl border border-slate-200/90 bg-white pr-8 pl-9 text-xs text-slate-800 shadow-2xs placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/15 focus:outline-none"
        />
        {search.isLoading && (
          <Loader2 className="absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 animate-spin text-teal-600" />
        )}
      </div>

      {showResults && (
        <div className="max-h-40 overflow-y-auto rounded-xl border border-slate-200/80 bg-slate-50/70 p-1.5">
          {list.map((u: any) => {
            const checked = selectedIds.includes(u.id);
            return (
              <label
                key={u.id}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs transition ${
                  checked ? 'bg-teal-50/90 text-teal-950' : 'text-slate-700 hover:bg-white'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggle(u.id)}
                    className="h-3.5 w-3.5 shrink-0 rounded border-slate-300 text-[#0f2e3a] focus:ring-teal-600"
                  />
                  <div className="min-w-0 truncate">
                    <span className="font-semibold text-slate-900">{u.firstName} {u.lastName}</span>
                    <span className="ml-1.5 text-[11px] text-slate-500">{u.email}</span>
                  </div>
                </div>
                {!roleFilter && (
                  <span className="shrink-0 rounded-md bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 ring-1 ring-slate-200/80">
                    {u.role}
                  </span>
                )}
              </label>
            );
          })}
          {search.hasSearched && list.length === 0 && !search.isLoading && (
            <p className="px-2.5 py-2 text-center text-xs text-slate-400">{emptyResult}</p>
          )}
        </div>
      )}

      {selectedIds.length > 0 && !roleFilter && (
        <p className="inline-flex items-center gap-1 text-[11px] font-medium text-teal-700">
          <UserCheck className="h-3 w-3" /> {selectedIds.length} usuario(s) seleccionado(s)
        </p>
      )}
    </div>
  );
}
