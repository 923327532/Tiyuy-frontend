'use client';

import { Clock, Eye, Heart, Megaphone, MessageSquare, Send } from 'lucide-react';
import { KpiCard } from '@/presentation/components/ui/Card';
import type { ActivityStats } from '@/core/domain/entities/Analytics';

interface ActivitiesStatsGridProps {
  stats?: ActivityStats;
  loading?: boolean;
}

export function ActivitiesStatsGrid({ stats, loading = false }: ActivitiesStatsGridProps) {
  const kpis = [
    {
      id: 'views',
      label: 'Vistas Totales',
      value: (stats?.totalViews ?? 0).toLocaleString(),
      hint: 'Lecturas registradas',
      icon: Eye,
      color: 'emerald' as const,
    },
    {
      id: 'contacts',
      label: 'Contactos',
      value: (stats?.totalContacts ?? 0).toLocaleString(),
      hint: 'Consultas de usuarios',
      icon: MessageSquare,
      color: 'cyan' as const,
    },
    {
      id: 'favorites',
      label: 'Favoritos',
      value: (stats?.totalFavorites ?? 0).toLocaleString(),
      hint: 'Guardados en lista',
      icon: Heart,
      color: 'indigo' as const,
    },
    {
      id: 'publications',
      label: 'Publicaciones',
      value: (stats?.totalPublications ?? 0).toLocaleString(),
      hint: 'Propiedades activas',
      icon: Megaphone,
      color: 'sage' as const,
    },
    {
      id: 'messages',
      label: 'Mensajes',
      value: (stats?.totalMessages ?? 0).toLocaleString(),
      hint: 'Interacción directa',
      icon: Send,
      color: 'slate' as const,
    },
    {
      id: 'pending',
      label: 'Pendientes',
      value: (stats?.pendingActions ?? 0).toLocaleString(),
      hint: 'Requieren gestión',
      icon: Clock,
      color: 'emerald' as const,
    },
  ];

  return (
    <section aria-label="Indicadores de actividad">
      <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <KpiCard
              key={kpi.id}
              icon={<Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />}
              value={kpi.value}
              label={kpi.label}
              hint={kpi.hint}
              loading={loading}
              color={kpi.color}
              index={index}
            />
          );
        })}
      </div>
    </section>
  );
}