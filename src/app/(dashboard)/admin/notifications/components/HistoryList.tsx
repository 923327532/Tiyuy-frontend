'use client';

import { AlertTriangle, Bell, Calendar, Eye, Inbox, Loader2, Trash2, Users } from 'lucide-react';
import { format } from 'date-fns';
import { HistoryPagination } from './HistoryPagination';
import { HistoryCardGrid } from './HistoryCardGrid';

export function HistoryList(p: any) {
  const isLoading = p.isLoadingHistory || p.isLoadingAdminAlerts;

  const combinedItems = [
    ...(p.historyFilters.typeFilter !== 'alert'
      ? (p.filteredNotifications || []).map((n: any) => ({ ...n, _kind: 'notification' as const }))
      : []),
    ...(p.historyFilters.typeFilter !== 'notification'
      ? (p.filteredAlerts || []).map((a: any) => ({ ...a, _kind: 'alert' as const }))
      : []),
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const totalNotifs = p.notificationHistory?.totalElements || 0;
  const totalAlerts = p.adminAlerts?.totalElements || 0;
  const totalRecords =
    p.historyFilters.typeFilter === 'notification'
      ? totalNotifs
      : p.historyFilters.typeFilter === 'alert'
      ? totalAlerts
      : totalNotifs + totalAlerts;

  const totalPages = Math.max(
    p.notificationHistory?.totalPages || 1,
    p.adminAlerts?.totalPages || 1
  );

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-14 text-xs text-slate-500">
        <Loader2 className="h-6 w-6 animate-spin text-teal-700" />
        <span>Cargando historial de envíos...</span>
      </div>
    );
  }

  if (combinedItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 px-4 py-14 text-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
          <Inbox className="h-5 w-5" />
        </div>
        <p className="text-sm font-bold text-slate-700">Sin registros en el historial</p>
        <p className="max-w-xs text-xs text-slate-400">
          No hay notificaciones ni alertas que coincidan con tu búsqueda actual.
        </p>
      </div>
    );
  }

  return (
    <div>
      {p.viewMode === 'cards' ? (
        <HistoryCardGrid
          items={combinedItems}
          getDeliveryStatus={p.getDeliveryStatus}
          getAlertTypeLabel={p.getAlertTypeLabel}
          onViewDetail={p.onViewDetail}
          onRequestDelete={p.onRequestDelete}
        />
      ) : (
        <>
          {/* Vista Desktop: Tabla estructurada */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/60 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3">Tipo</th>
                  <th className="px-4 py-3">Asunto y Mensaje</th>
                  <th className="px-4 py-3">Alcance</th>
                  <th className="px-4 py-3">Estado</th>
                  <th className="px-4 py-3">Fecha</th>
                  <th className="px-5 py-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {combinedItems.map((item) => {
                  const isAlert = item._kind === 'alert';
                  const status = p.getDeliveryStatus(item);
                  const count = isAlert ? item.targetUserCount || 0 : item.recipientCount || 1;

                  return (
                    <tr key={`${item._kind}-${item.id}`} className="transition-colors hover:bg-slate-50/80">
                      <td className="whitespace-nowrap px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${
                            isAlert
                              ? 'bg-rose-50 text-rose-700 ring-1 ring-rose-200/70'
                              : 'bg-teal-50 text-teal-800 ring-1 ring-teal-200/70'
                          }`}
                        >
                          {isAlert ? <AlertTriangle className="h-3 w-3" /> : <Bell className="h-3 w-3" />}
                          {isAlert ? p.getAlertTypeLabel(item.alertType) : 'Notificación'}
                        </span>
                      </td>
                      <td className="max-w-md px-4 py-3.5">
                        <p className="truncate font-bold text-slate-900">{item.title || item.subject}</p>
                        <p className="mt-0.5 truncate text-[11px] text-slate-500">{item.message}</p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
                        <span className="inline-flex items-center gap-1 font-medium">
                          <Users className="h-3.5 w-3.5 text-teal-700" />
                          {count} {count === 1 ? 'usuario' : 'usuarios'}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${status.color}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                          {status.label}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-[11px] text-slate-500">
                        {format(new Date(item.createdAt), 'dd MMM yyyy, HH:mm')}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => p.onViewDetail(item._kind, item)}
                            className="inline-flex h-8 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 text-[11px] font-semibold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50/60 hover:text-teal-800"
                          >
                            <Eye className="h-3.5 w-3.5" /> Detalle
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              p.onRequestDelete({ type: item._kind, id: item.id, title: item.title || item.subject });
                            }}
                            title="Eliminar"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Vista Móvil: Lista compacta táctil */}
          <div className="divide-y divide-slate-100 md:hidden">
            {combinedItems.map((item) => {
              const isAlert = item._kind === 'alert';
              const status = p.getDeliveryStatus(item);
              const count = isAlert ? item.targetUserCount || 0 : item.recipientCount || 1;

              return (
                <div key={`${item._kind}-${item.id}`} className="space-y-2.5 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                        isAlert ? 'bg-rose-50 text-rose-700' : 'bg-teal-50 text-teal-800'
                      }`}
                    >
                      {isAlert ? <AlertTriangle className="h-3 w-3" /> : <Bell className="h-3 w-3" />}
                      {isAlert ? p.getAlertTypeLabel(item.alertType) : 'Notificación'}
                    </span>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${status.color}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                      {status.label}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-slate-900">{item.title || item.subject}</p>
                    <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-500">{item.message}</p>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-3 text-[11px] text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {format(new Date(item.createdAt), 'dd/MM/yy HH:mm')}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3 w-3" /> {count}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => p.onViewDetail(item._kind, item)}
                        className="rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700"
                      >
                        Ver
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          p.onRequestDelete({ type: item._kind, id: item.id, title: item.title || item.subject });
                        }}
                        className="rounded-lg border border-rose-200 bg-rose-50/60 p-1.5 text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      <HistoryPagination
        page={p.historyFilters.page}
        size={p.historyFilters.size}
        totalPages={totalPages}
        totalRecords={totalRecords}
        visibleCount={combinedItems.length}
        onPageChange={p.onPageChange}
        onPageSizeChange={p.onPageSizeChange}
      />
    </div>
  );
}

