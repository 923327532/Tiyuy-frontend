/**
 * Admin Bulk Operations Component
 * Provides bulk operations for admin management
 * Based on real backend permissions and endpoints
 */

'use client';

import { useState } from 'react';
import { usePermissions } from '@/presentation/hooks/usePermissions';
import { Button } from '@/presentation/components/ui/Button';
import { Modal } from '@/presentation/components/ui/Modal';
import { UserListItem } from '@/core/domain/entities/Admin';

interface AdminBulkOperationsProps {
  selectedItems: UserListItem[];
  onClearSelection: () => void;
  onOperationComplete: () => void;
  itemType: 'users' | 'agents' | 'developers';
}

export function AdminBulkOperations({ 
  selectedItems, 
  onClearSelection, 
  onOperationComplete,
  itemType 
}: AdminBulkOperationsProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [operationType, setOperationType] = useState<'status' | 'role' | 'delete'>('status');
  const [operationData, setOperationData] = useState({
    enabled: true,
    reason: '',
    newRole: 'USER'
  });

  const { hasPermission } = usePermissions();

  // Check permissions based on item type and operation
  const canChangeStatus = itemType === 'users' 
    ? hasPermission('USERS_UPDATE') 
    : hasPermission('USERS_UPDATE');

  const canChangeRole = itemType === 'users' 
    ? hasPermission('USERS_CHANGE_ROLE') 
    : false; // Only users can change roles

  const canDelete = itemType === 'users' 
    ? hasPermission('USERS_DELETE') 
    : false; // Only users can be deleted

  const hasAnyPermission = canChangeStatus || canChangeRole || canDelete;

  if (!hasAnyPermission || selectedItems.length === 0) {
    return null;
  }

  const handleBulkOperation = (type: 'status' | 'role' | 'delete') => {
    setOperationType(type);
    setIsModalOpen(true);
  };

  const executeBulkOperation = async () => {
    // TODO: Implement actual bulk operation calls to backend

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsModalOpen(false);
    setOperationData({ enabled: true, reason: '', newRole: 'USER' });
    onClearSelection();
    onOperationComplete();
  };

  const getOperationLabel = () => {
    switch (operationType) {
      case 'status':
        return operationData.enabled ? 'Activate' : 'Deactivate';
      case 'role':
        return 'Change Role';
      case 'delete':
        return 'Delete';
      default:
        return 'Operation';
    }
  };

  const getItemTypeLabel = () => {
    switch (itemType) {
      case 'users':
        return 'users';
      case 'agents':
        return 'agents';
      case 'developers':
        return 'developers';
      default:
        return 'items';
    }
  };

  return (
    <>
      {/* Bulk Actions Bar */}
      <div className="bg-[var(--admin-metric-total-soft)] border border-[color:var(--admin-metric-total-accent)] rounded-lg p-4 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-medium text-[color:var(--admin-metric-total-text)]">
              {selectedItems.length} {getItemTypeLabel()} selected
            </span>
            <Button
              variant="outline"
              onClick={onClearSelection}
              className="text-[color:var(--admin-metric-total-text)] border-[color:var(--admin-metric-total-accent)] hover:bg-[var(--admin-metric-total-soft)]"
            >
              Clear Selection
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {canChangeStatus && (
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => {
                    setOperationData({ ...operationData, enabled: true });
                    handleBulkOperation('status');
                  }}
                  className="bg-[var(--admin-metric-active-text)] hover:bg-[var(--color-success-on-light)] text-[color:var(--text-on-brand)]"
                >
                  Activate
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    setOperationData({ ...operationData, enabled: false });
                    handleBulkOperation('status');
                  }}
                  className="bg-[var(--admin-metric-danger-text)] hover:bg-[var(--color-danger-on-light)] text-[color:var(--text-on-brand)]"
                >
                  Deactivate
                </Button>
              </div>
            )}

            {canChangeRole && (
              <Button
                size="sm"
                onClick={() => handleBulkOperation('role')}
                className="bg-[var(--bg-admin-sidebar)] hover:bg-[var(--bg-admin-sidebar-hover)] text-[color:var(--text-on-brand)]"
              >
                Change Role
              </Button>
            )}

            {canDelete && (
              <Button
                size="sm"
                onClick={() => handleBulkOperation('delete')}
                className="bg-[var(--admin-metric-danger-text)] hover:bg-[var(--color-danger-on-light)] text-[color:var(--text-on-brand)]"
              >
                Delete
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Bulk Operation Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <div className="bg-surface-card rounded-lg p-6 max-w-md w-full">
          <h3 className="text-lg font-semibold mb-4">
            {getOperationLabel()} {selectedItems.length} {getItemTypeLabel()}
          </h3>

          {operationType === 'status' && (
            <div className="space-y-4">
              <div className="text-sm text-content-secondary">
                You are about to {operationData.enabled ? 'activate' : 'deactivate'} {selectedItems.length} {getItemTypeLabel()}.
              </div>

              <div>
                <label className="block text-sm font-medium text-content mb-2">
                  Reason (optional)
                </label>
                <textarea
                  value={operationData.reason}
                  onChange={(e) => setOperationData({ ...operationData, reason: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-border-input rounded-md bg-surface-card text-content focus:ring-2 focus:ring-[color:var(--admin-metric-total-accent)]"
                  placeholder="Enter reason for this action..."
                />
              </div>
            </div>
          )}

          {operationType === 'role' && (
            <div className="space-y-4">
              <div className="text-sm text-content-secondary">
                You are about to change the role of {selectedItems.length} {getItemTypeLabel()}.
              </div>

              <div>
                <label className="block text-sm font-medium text-content mb-2">
                  New Role
                </label>
                <select
                  value={operationData.newRole}
                  onChange={(e) => setOperationData({ ...operationData, newRole: e.target.value })}
                  className="w-full px-3 py-2 border border-border-input rounded-md bg-surface-card text-content focus:ring-2 focus:ring-[color:var(--admin-metric-total-accent)]"
                >
                  <option value="USER">User</option>
                  <option value="AGENT">Agent</option>
                  <option value="DEVELOPER">Developer</option>
                  <option value="ADMIN">Admin</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-content mb-2">
                  Reason
                </label>
                <textarea
                  value={operationData.reason}
                  onChange={(e) => setOperationData({ ...operationData, reason: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-border-input rounded-md bg-surface-card text-content focus:ring-2 focus:ring-[color:var(--admin-metric-total-accent)]"
                  placeholder="Enter reason for role change..."
                  required
                />
              </div>
            </div>
          )}

          {operationType === 'delete' && (
            <div className="space-y-4">
              <div className="rounded-lg bg-[var(--admin-metric-danger-soft)] p-3 text-sm text-[color:var(--admin-metric-danger-text)]">
                <strong>Warning:</strong> You are about to delete {selectedItems.length} {getItemTypeLabel()}.
                This action cannot be undone.
              </div>

              <div>
                <label className="block text-sm font-medium text-content mb-2">
                  Reason for deletion
                </label>
                <textarea
                  value={operationData.reason}
                  onChange={(e) => setOperationData({ ...operationData, reason: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-border-input rounded-md bg-surface-card text-content focus:ring-2 focus:ring-[color:var(--admin-metric-danger-accent)]"
                  placeholder="Enter reason for deletion..."
                  required
                />
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => setIsModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={() => executeBulkOperation()}
              className={
                operationType === 'delete' 
                  ? 'bg-[var(--admin-metric-danger-text)] hover:bg-[var(--color-danger-on-light)] text-[color:var(--text-on-brand)]'
                  : operationType === 'status' && !operationData.enabled
                  ? 'bg-[var(--admin-metric-danger-text)] hover:bg-[var(--color-danger-on-light)] text-[color:var(--text-on-brand)]'
                  : 'bg-[var(--admin-metric-total-text)] hover:bg-[var(--color-info-on-light)] text-[color:var(--text-on-brand)]'
              }
            >
              {getOperationLabel()} {selectedItems.length} {getItemTypeLabel()}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
