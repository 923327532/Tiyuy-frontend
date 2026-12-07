'use client';

import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Calendar,
  CheckCheck,
  Clock,
  Home,
  Inbox,
  Star,
  Users,
  X,
} from 'lucide-react';
import { useUnifiedNotifications } from '@/presentation/hooks/useUnifiedNotifications';

export function AdminNotificationsMenu() {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [mounted, setMounted] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const { notifications, isLoading, unreadCount, markAsRead, markAllAsRead } =
    useUnifiedNotifications('all');

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        buttonRef.current &&
        !buttonRef.current.contains(target)
      ) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const visibleList = notifications.filter((n) => (filter === 'unread' ? !n.read : true));

  const renderIcon = (type: string) => {
    switch (type) {
      case 'ADMIN_NOTIFICATION':
        return <AlertTriangle className="h-4 w-4 text-rose-500" />;
      case 'PROPERTY_PUBLISHED':
        return <Home className="h-4 w-4 text-emerald-500" />;
      case 'EVENT_CREATED':
      case 'EVENT_REMINDER':
        return <Calendar className="h-4 w-4 text-sky-500" />;
      case 'CONTACT':
      case 'EVENT_JOINED':
        return <Users className="h-4 w-4 text-indigo-500" />;
      case 'MARKETING':
        return <Star className="h-4 w-4 text-amber-500" />;
      default:
        return <Bell className="h-4 w-4 text-emerald-500" />;
    }
  };

  const formatTime = (dateStr: string) => {
    const diffMin = Math.floor((Date.now() - new Date(dateStr).getTime()) / 60000);
    if (diffMin < 1) return 'Ahora';
    if (diffMin < 60) return `Hace ${diffMin}m`;
    const diffH = Math.floor(diffMin / 60);
    if (diffH < 24) return `Hace ${diffH}h`;
    return new Date(dateStr).toLocaleDateString('es-PE', { day: '2-digit', month: 'short' });
  };

  const panel =
    open && mounted
      ? createPortal(
          <div className="fixed inset-0 z-50">
            {/* Backdrop oscuro */}
            <div
              className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs"
              onClick={() => setOpen(false)}
            />

            {/* Panel flotante: Bottom sheet en móvil, Popover en escritorio */}
            <div
              ref={panelRef}
              role="dialog"
              aria-label="Panel de notificaciones"
              className="fixed inset-x-0 bottom-0 z-50 flex max-h-[82vh] flex-col overflow-hidden rounded-t-3xl border border-slate-700/60 bg-white shadow-2xl sm:inset-x-auto sm:bottom-auto sm:right-6 sm:top-16 sm:w-96 sm:max-h-[32rem] sm:rounded-2xl"
            >
              {/* Cabecera con el mismo tono oscuro del Header y Sidebar */}
              <div className="border-b border-slate-800 bg-slate-900 px-4 pt-2.5 pb-3 text-white sm:pt-3.5">
                <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-slate-700 sm:hidden" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-800 ring-1 ring-slate-700">
                      <Bell className="h-4 w-4 text-emerald-400" />
                    </span>
                    <div>
                      <h3 className="text-xs font-bold tracking-wide text-white">Notificaciones</h3>
                      <p className="text-[11px] text-slate-400">
                        {unreadCount > 0 ? `${unreadCount} pendiente(s) por leer` : 'Estás al día'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={() => markAllAsRead()}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-200 ring-1 ring-slate-700 transition hover:bg-slate-700"
                      >
                        <CheckCheck className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Leer todo</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                      aria-label="Cerrar notificaciones"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Tabs Todas / Sin leer */}
                <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl bg-slate-950/60 p-1">
                  <button
                    type="button"
                    onClick={() => setFilter('all')}
                    className={`rounded-lg py-1.5 text-xs font-semibold transition ${
                      filter === 'all'
                        ? 'bg-slate-800 text-white shadow-xs'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Todas ({notifications.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilter('unread')}
                    className={`rounded-lg py-1.5 text-xs font-semibold transition ${
                      filter === 'unread'
                        ? 'bg-slate-800 text-white shadow-xs'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Sin leer ({unreadCount})
                  </button>
                </div>
              </div>

              {/* Lista de tarjetas estilo celular */}
              <div className="flex-1 space-y-2 overflow-y-auto bg-slate-100 p-3">
                {isLoading ? (
                  [1, 2, 3].map((n) => (
                    <div key={n} className="flex animate-pulse gap-3 rounded-2xl bg-white p-3">
                      <div className="h-9 w-9 shrink-0 rounded-xl bg-slate-200" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3 w-2/3 rounded bg-slate-200" />
                        <div className="h-2.5 w-full rounded bg-slate-100" />
                      </div>
                    </div>
                  ))
                ) : visibleList.length === 0 ? (
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center">
                    <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                      <Inbox className="h-5 w-5" />
                    </div>
                    <p className="text-xs font-bold text-slate-800">
                      {filter === 'unread' ? 'Sin notificaciones pendientes' : 'Bandeja vacía'}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Aquí verás avisos del sistema y actividad reciente.
                    </p>
                  </div>
                ) : (
                  visibleList.slice(0, 12).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        if (!item.read) markAsRead(item.id);
                      }}
                      className={`flex w-full items-start gap-3 rounded-2xl border p-3 text-left transition ${
                        !item.read
                          ? 'border-slate-300 bg-white shadow-xs hover:border-emerald-400'
                          : 'border-slate-200/80 bg-white/80 hover:bg-white'
                      }`}
                    >
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                        {renderIcon(item.type)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p
                            className={`line-clamp-1 text-xs ${
                              !item.read ? 'font-bold text-slate-900' : 'font-semibold text-slate-600'
                            }`}
                          >
                            {item.title}
                          </p>
                          <span className="inline-flex shrink-0 items-center gap-1 text-[10px] text-slate-400">
                            <Clock className="h-2.5 w-2.5" />
                            {formatTime(item.createdAt)}
                          </span>
                        </div>

                        <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-slate-500">
                          {item.message}
                        </p>
                      </div>

                      {!item.read && (
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                      )}
                    </button>
                  ))
                )}
              </div>

              {/* Botón inferior oscuro igual al Header/Sidebar */}
              <div className="border-t border-slate-200 bg-white p-3">
                <Link
                  href="/admin/notifications"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                >
                  <span>Abrir Centro de Notificaciones</span>
                  <ArrowRight className="h-3.5 w-3.5 text-emerald-400" />
                </Link>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={unreadCount > 0 ? `Notificaciones, ${unreadCount} sin leer` : 'Notificaciones'}
        className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
          open
            ? 'bg-slate-800 text-white'
            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
        }`}
      >
        <Bell className="h-5 w-5" aria-hidden="true" />
        {unreadCount > 0 && (
          <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {panel}
    </>
  );
}