export interface CreatePlanFormState {
  code: string;
  displayName: string;
  description: string;
  priceInPen: number;
  priceInUsd: number;
  currency: string;
  durationDays: number;
  publicationsLimit: number;
  projectsLimit: number;
  photosLimit: number;
  campaignsLimit: number;
  bannersLimit: number;
  isActive: boolean;
  isFeatured: boolean;
  displayOrder: number;
  billingCycle: string;
  isPromotional: boolean;
  features: string[];
}

export const INITIAL_PLAN_FORM: CreatePlanFormState = {
  code: '',
  displayName: '',
  description: '',
  priceInPen: 0,
  priceInUsd: 0,
  currency: 'PEN',
  durationDays: 30,
  publicationsLimit: 1,
  projectsLimit: 0,
  photosLimit: 5,
  campaignsLimit: 0,
  bannersLimit: 0,
  isActive: true,
  isFeatured: false,
  displayOrder: 0,
  billingCycle: 'MONTHLY',
  isPromotional: false,
  features: ['Publicación de propiedades'],
};