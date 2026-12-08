'use client';

import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import {
  useFinanceStats,
  useSubscriptionPlans,
  useCreateSubscriptionPlan,
  useUpdateSubscriptionPlan,
  useDeleteSubscriptionPlan,
  useTogglePlanStatus,
  useCreateAgencyDiscount,
} from '@/presentation/hooks/useAdmin';
import { useCreateActionParam } from '@/presentation/hooks/useCreateActionParam';
import { adminRepository } from '@/infrastructure/repositories/AdminRepository';
import type { SubscriptionPlan, AgencyPlanDiscount } from '@/core/domain/entities/Admin';

interface SearchEntityResult {
  id: number;
  name: string;
  type: string;
}

export function useAdminPlansPage() {
  const [isEditPlanModalOpen, setIsEditPlanModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
  const [editForm, setEditForm] = useState<Partial<SubscriptionPlan>>({});

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  useCreateActionParam(() => setIsCreateModalOpen(true));

  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    plan: SubscriptionPlan | null;
  }>({
    isOpen: false,
    plan: null,
  });

  const [isDiscountModalOpen, setIsDiscountModalOpen] = useState(false);
  const [discountPlan, setDiscountPlan] = useState<SubscriptionPlan | null>(null);
  const [agencyId, setAgencyId] = useState('');
  const [discountPercentage, setDiscountPercentage] = useState('');
  const [customPrice, setCustomPrice] = useState('');
  const [discountNotes, setDiscountNotes] = useState('');
  const [agencyRuc, setAgencyRuc] = useState('');
  const [agentDni, setAgentDni] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<SearchEntityResult | null>(null);

  const queryClient = useQueryClient();
  const { data: financeStats, isLoading: statsLoading } = useFinanceStats();
  const { data: plans, isLoading: plansLoading } = useSubscriptionPlans();

  const createPlanMutation = useCreateSubscriptionPlan();
  const updatePlanMutation = useUpdateSubscriptionPlan();
  const deletePlanMutation = useDeleteSubscriptionPlan();
  const togglePlanMutation = useTogglePlanStatus();
  const createDiscountMutation = useCreateAgencyDiscount();

  const handleRefreshData = () => {
    queryClient.invalidateQueries({ queryKey: ['admin', 'dashboard', 'financeStats'] });
    queryClient.invalidateQueries({ queryKey: ['admin', 'subscriptions', 'plans'] });
  };

  const handleEditPlan = (plan: SubscriptionPlan) => {
    setSelectedPlan(plan);
    setEditForm({
      displayName: plan.displayName,
      description: plan.description,
      priceInPen: plan.priceInPen,
      priceInUsd: plan.priceInUsd,
      durationDays: plan.durationDays,
      publicationsLimit: plan.publicationsLimit,
      projectsLimit: plan.projectsLimit,
      photosLimit: plan.photosLimit,
      isActive: plan.isActive,
      isFeatured: plan.isFeatured,
      features: plan.features,
    });
    setIsEditPlanModalOpen(true);
  };

  const handleCreatePlan = async (planData: unknown) => {
    try {
      await createPlanMutation.mutateAsync(planData as never);
      setIsCreateModalOpen(false);
    } catch {
      // Error gestionado por el hook de mutación
    }
  };

  const handleSavePlan = async () => {
    if (!selectedPlan) return;
    try {
      await updatePlanMutation.mutateAsync({
        planId: selectedPlan.id,
        plan: editForm,
      });
      setIsEditPlanModalOpen(false);
    } catch {
      // Error gestionado por el hook de mutación
    }
  };

  const handleDeletePlan = async () => {
    if (!deleteConfirm.plan) return;
    try {
      await deletePlanMutation.mutateAsync(deleteConfirm.plan.id);
      setDeleteConfirm({ isOpen: false, plan: null });
    } catch {
      // Error gestionado por el hook de mutación
    }
  };

  const handleTogglePlan = async (planId: number) => {
    if (confirm('¿Estás seguro de cambiar el estado de este plan?')) {
      await togglePlanMutation.mutateAsync(planId);
    }
  };

  const handleManageDiscounts = (plan: SubscriptionPlan) => {
    setDiscountPlan(plan);
    setAgencyId('');
    setDiscountPercentage('');
    setCustomPrice('');
    setDiscountNotes('');
    setAgencyRuc('');
    setAgentDni('');
    setSearchResult(null);
    setIsDiscountModalOpen(true);
  };

  const handleSearchAgency = async () => {
    if (!agencyRuc && !agentDni) return;

    setIsSearching(true);
    try {
      if (agencyRuc) {
        const result = await adminRepository.searchAgencyByRuc(agencyRuc);
        if (result.found) {
          setSearchResult({ id: result.id, name: result.name, type: result.type });
          setAgencyId(result.id.toString());
        } else {
          alert('Inmobiliaria no encontrada con ese RUC');
        }
      } else if (agentDni) {
        const result = await adminRepository.searchAgentByDni(agentDni);
        if (result.found) {
          setSearchResult({ id: result.id, name: result.name, type: result.type });
          setAgencyId(result.id.toString());
        } else {
          alert('Agente no encontrado con ese DNI');
        }
      }
    } catch {
      alert('Error buscando. Verifica el RUC o DNI.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleCreateDiscount = async () => {
    if (!discountPlan || !agencyId) return;

    const discount: Partial<AgencyPlanDiscount> = {
      agencyId: parseInt(agencyId, 10),
      planId: discountPlan.id,
      notes: discountNotes,
    };

    if (customPrice) discount.customPricePen = parseFloat(customPrice);
    if (discountPercentage) discount.discountPercentage = parseFloat(discountPercentage);

    await createDiscountMutation.mutateAsync({
      planId: discountPlan.id,
      discount,
    });

    setIsDiscountModalOpen(false);
  };

  return {
    financeStats,
    statsLoading,
    plans,
    plansLoading,
    isEditPlanModalOpen,
    setIsEditPlanModalOpen,
    selectedPlan,
    editForm,
    setEditForm,
    isCreateModalOpen,
    setIsCreateModalOpen,
    deleteConfirm,
    setDeleteConfirm,
    isDiscountModalOpen,
    setIsDiscountModalOpen,
    discountPlan,
    discountPercentage,
    setDiscountPercentage,
    customPrice,
    setCustomPrice,
    discountNotes,
    setDiscountNotes,
    agencyRuc,
    setAgencyRuc,
    agentDni,
    setAgentDni,
    isSearching,
    searchResult,
    isCreatingPlan: createPlanMutation.isPending,
    isUpdatingPlan: updatePlanMutation.isPending,
    isDeletingPlan: deletePlanMutation.isPending,
    isCreatingDiscount: createDiscountMutation.isPending,
    handleRefreshData,
    handleEditPlan,
    handleCreatePlan,
    handleSavePlan,
    handleDeletePlan,
    handleTogglePlan,
    handleManageDiscounts,
    handleSearchAgency,
    handleCreateDiscount,
  };
}