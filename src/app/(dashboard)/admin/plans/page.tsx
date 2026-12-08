'use client';

import { Card } from '@/presentation/components/ui/Card';
import { RealtimeFinanceChart } from '@/presentation/components/admin/RealtimeFinanceChart/RealtimeFinanceChart';
import { EditPlanModal } from '@/presentation/components/admin/PlansModals/EditPlanModal';
import { CreatePlanModal } from '@/presentation/components/admin/PlansModals/CreatePlanModal/CreatePlanModal';
import { DiscountModal } from '@/presentation/components/admin/PlansModals/DiscountModal';
import { useAdminPlansPage } from './hooks/useAdminPlansPage';
import { PlansHeader } from './components/PlansHeader';
import { PlansStatsGrid } from './components/PlansStatsGrid';
import { PlansCatalogSection } from './components/PlansCatalogSection';
import { DeletePlanModal } from './components/DeletePlanModal';

export default function PlansPage() {
  const vm = useAdminPlansPage();

  return (
    <div className="admin-page space-y-4 sm:space-y-6">
      <PlansHeader isRefreshing={vm.statsLoading} onRefresh={vm.handleRefreshData} />

      {vm.financeStats && <PlansStatsGrid stats={vm.financeStats} loading={vm.statsLoading} />}

      <Card padding="none" className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        <div className="flex flex-col gap-1 border-b border-slate-100 bg-white px-5 py-4 text-left sm:px-6">
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Historial Financiero en Tiempo Real<span className="text-teal-700">.</span>
          </h2>
          <p className="text-xs text-slate-500">
            Ingresos, suscripciones y transacciones - Datos reales del backend
          </p>
        </div>
        <RealtimeFinanceChart />
      </Card>

      <PlansCatalogSection
        plans={vm.plans}
        isLoading={vm.plansLoading}
        onOpenCreate={() => vm.setIsCreateModalOpen(true)}
        onEditPlan={vm.handleEditPlan}
        onManageDiscounts={vm.handleManageDiscounts}
        onTogglePlan={vm.handleTogglePlan}
        onDeletePlan={(plan) => vm.setDeleteConfirm({ isOpen: true, plan })}
      />

      <CreatePlanModal
        isOpen={vm.isCreateModalOpen}
        onClose={() => vm.setIsCreateModalOpen(false)}
        onCreate={vm.handleCreatePlan}
        isPending={vm.isCreatingPlan}
      />

      {vm.isEditPlanModalOpen && vm.selectedPlan && (
        <EditPlanModal
          isOpen={vm.isEditPlanModalOpen}
          onClose={() => vm.setIsEditPlanModalOpen(false)}
          selectedPlan={vm.selectedPlan}
          editForm={vm.editForm}
          setEditForm={vm.setEditForm}
          onSave={vm.handleSavePlan}
          isPending={vm.isUpdatingPlan}
        />
      )}

      <DeletePlanModal
        isOpen={vm.deleteConfirm.isOpen}
        plan={vm.deleteConfirm.plan}
        isPending={vm.isDeletingPlan}
        onCancel={() => vm.setDeleteConfirm({ isOpen: false, plan: null })}
        onConfirm={vm.handleDeletePlan}
      />

      {vm.isDiscountModalOpen && vm.discountPlan && (
        <DiscountModal
          isOpen={vm.isDiscountModalOpen}
          onClose={() => vm.setIsDiscountModalOpen(false)}
          discountPlan={vm.discountPlan}
          discountPercentage={vm.discountPercentage}
          setDiscountPercentage={vm.setDiscountPercentage}
          customPrice={vm.customPrice}
          setCustomPrice={vm.setCustomPrice}
          discountNotes={vm.discountNotes}
          setDiscountNotes={vm.setDiscountNotes}
          agencyRuc={vm.agencyRuc}
          setAgencyRuc={vm.setAgencyRuc}
          agentDni={vm.agentDni}
          setAgentDni={vm.setAgentDni}
          isSearching={vm.isSearching}
          searchResult={vm.searchResult}
          onSearch={vm.handleSearchAgency}
          onCreateDiscount={vm.handleCreateDiscount}
          isPending={vm.isCreatingDiscount}
        />
      )}
    </div>
  );
}