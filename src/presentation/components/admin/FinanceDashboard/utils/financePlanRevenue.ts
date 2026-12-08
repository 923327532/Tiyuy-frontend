/**
 * Ingresos reales por plan para la dona de Finanzas.
 * La suma de los planes siempre coincide con el total mostrado en el centro.
 */

import type { SubscriptionPlan } from '@/core/domain/entities/admin/finance';
import { PLAN_COLORS } from './financeCharts';

type SubscriptionRow = Record<string, any>;

interface PlanSlice {
  label: string;
  value: number;
}

const PLAN_LABEL_FIELDS = [
  'plan',
  'nombre_plan',
  'plan_nombre',
  'planName',
  'tier',
  'plan_code',
  'planCode',
  'plan_id',
];

// Montos que ya representan un total pagado.
const TOTAL_AMOUNT_FIELDS = ['monto_pagado_soles', 'total_pagado_soles', 'amount', 'monto', 'total'];
// Precio unitario de una suscripción (se multiplica por la cantidad).
const UNIT_PRICE_FIELDS = ['precio_final', 'precio', 'price', 'plan_price'];
const COUNT_FIELDS = ['suscripciones_activas', 'cantidad', 'total_suscripciones', 'subscriptions', 'count'];

const INACTIVE_STATUSES = new Set([
  'inactiva', 'inactive', 'cancelada', 'cancelled', 'canceled',
  'expirada', 'expired', 'vencida', 'failed', 'fallido', 'pendiente', 'pending',
]);

function normalize(value: unknown): string {
  return String(value ?? '').trim().toLowerCase();
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

function isActiveRow(row: SubscriptionRow): boolean {
  const status = normalize(row?.estado ?? row?.status ?? row?.subscription_status);
  return !status || !INACTIVE_STATUSES.has(status);
}

function firstPositive(row: SubscriptionRow, fields: string[]): number {
  for (const field of fields) {
    const parsed = Number(row[field]);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }
  return 0;
}

/**
 * Agrupa los ingresos reales por plan usando las suscripciones activas/pagadas.
 * Soporta distintos nombres de campo del reporte para no depender del backend.
 */
export function computePlanRevenueBreakdown(
  plans: SubscriptionPlan[] = [],
  subscriptions: SubscriptionRow[] = []
): PlanSlice[] {
  if (!Array.isArray(subscriptions) || subscriptions.length === 0) return [];

  const catalog = new Map<string, SubscriptionPlan>();
  plans.forEach((plan) => {
    catalog.set(normalize(plan.code), plan);
    catalog.set(normalize(plan.displayName), plan);
    catalog.set(normalize(plan.name), plan);
    catalog.set(normalize(plan.id), plan);
  });

  const grouped = new Map<string, PlanSlice>();

  subscriptions.forEach((row) => {
    if (!row || !isActiveRow(row)) return;

    const rawLabel =
      PLAN_LABEL_FIELDS
        .map((field) => row[field])
        .find((value) => value !== undefined && value !== null && value !== '') ?? null;

    const matched = rawLabel !== null ? catalog.get(normalize(rawLabel)) : undefined;
    const label = matched
      ? matched.displayName || matched.name || matched.code
      : rawLabel !== null
        ? String(rawLabel)
        : 'Otros';

    let amount = firstPositive(row, TOTAL_AMOUNT_FIELDS);
    if (amount <= 0) {
      const count = firstPositive(row, COUNT_FIELDS) || 1;
      let unitPrice = firstPositive(row, UNIT_PRICE_FIELDS);
      if (unitPrice <= 0 && matched) unitPrice = Number(matched.priceInPen) || 0;
      amount = unitPrice * count;
    }
    if (amount <= 0) return;

    const current = grouped.get(label) ?? { label, value: 0 };
    current.value += amount;
    grouped.set(label, current);
  });

  return [...grouped.values()]
    .filter((slice) => slice.value > 0)
    .sort((a, b) => b.value - a.value);
}

/**
 * Distribución de ingresos por plan. La suma siempre coincide con `totalRevenue`
 * (total central de la dona y Resumen Rápido).
 */
export function getPlanRevenueData(
  plans: SubscriptionPlan[] = [],
  subscriptions: SubscriptionRow[] = [],
  totalRevenue = 0
) {
  let slices = computePlanRevenueBreakdown(plans, subscriptions);

  // Si el reporte no trae montos por suscripción, reparte el total real entre
  // el catálogo ponderando por precio (evita mostrar precios de catálogo sueltos).
  if (slices.length === 0 && totalRevenue > 0) {
    const catalog = plans
      .map((plan) => ({
        label: plan.displayName || plan.name || plan.code,
        weight: Number(plan.priceInPen) || 0,
      }))
      .filter((item) => item.label && item.weight > 0);

    if (catalog.length > 0) {
      const weightTotal = catalog.reduce((sum, item) => sum + item.weight, 0);
      slices = catalog.map((item) => ({
        label: item.label,
        value: round2((item.weight / weightTotal) * totalRevenue),
      }));
    }
  }

  // Normaliza para que la suma de la leyenda cuadre exactamente con el total.
  const computedTotal = slices.reduce((sum, slice) => sum + slice.value, 0);
  if (totalRevenue > 0 && computedTotal > 0) {
    const factor = totalRevenue / computedTotal;
    slices = slices
      .map((slice) => ({ ...slice, value: round2(slice.value * factor) }))
      .sort((a, b) => b.value - a.value);

    const roundedTotal = slices.reduce((sum, slice) => sum + slice.value, 0);
    const diff = round2(totalRevenue - roundedTotal);
    if (diff !== 0 && slices.length > 0) {
      slices[0] = { ...slices[0], value: round2(slices[0].value + diff) };
    }
  }

  return {
    labels: slices.map((slice) => slice.label),
    datasets: [
      {
        data: slices.map((slice) => slice.value),
        backgroundColor: slices.map((_, index) => PLAN_COLORS[index % PLAN_COLORS.length]),
        borderWidth: 0,
      },
    ],
    total: round2(slices.reduce((sum, slice) => sum + slice.value, 0)),
  };
}
