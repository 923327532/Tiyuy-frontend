'use client';

import { UserRound } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

import { ROLE_CONFIG, ROLE_LABELS } from './Config';

interface RoleItemProps {
  role: string;
  count: number;
  index: number;
}

export function RoleItem({ role, count, index }: RoleItemProps) {
  const reducedMotion = useReducedMotion();
  const config = ROLE_CONFIG[role] ?? {
    icon: <UserRound aria-hidden="true" />,
    tone: 'default',
  };

  return (
    <motion.div
      className="users-stats-role users-overview-role"
      data-role-tone={config.tone}
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={reducedMotion ? undefined : { y: -1 }}
      style={{ '--role-index': index } as React.CSSProperties}
    >
      <span className="users-stats-role__icon users-overview-role__icon">
        {config.icon}
      </span>

      <span className="users-stats-role__name users-overview-role__name">{ROLE_LABELS[role] || role}</span>

      <span className="users-stats-role__count users-overview-role__count">
        {count.toLocaleString('es-PE')}
      </span>
    </motion.div>
  );
}