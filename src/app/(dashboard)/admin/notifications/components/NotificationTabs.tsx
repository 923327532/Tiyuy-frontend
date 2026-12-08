'use client';

import { AlertTriangle, Bell, History } from 'lucide-react';

interface NotificationTabsProps {
  activeTab: 'send' | 'alerts' | 'history';
  onTabChange: (tab: 'send' | 'alerts' | 'history') => void;
}

const tabs = [
  { id: 'send' as const, label: 'Notificaciones', icon: Bell },
  { id: 'alerts' as const, label: 'Alertas', icon: AlertTriangle },
  { id: 'history' as const, label: 'Historial', icon: History },
];

export function NotificationTabs({ activeTab, onTabChange }: NotificationTabsProps) {
  return (
    <div className="grid w-full grid-cols-3 gap-1 rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] sm:inline-flex sm:w-auto">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all sm:px-4 ${
              isActive
                ? 'bg-[#0f2e3a] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Icon className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-teal-300' : 'text-slate-400'}`} />
            <span className="truncate">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
