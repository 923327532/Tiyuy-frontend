'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { axiosClient } from '@/infrastructure/api/axios-client';
import { ReclamoDetailModal } from './components/ReclamoDetailModal';
import { ReclamosFeedSection } from './components/ReclamosFeedSection';
import { ReclamosHeader } from './components/ReclamosHeader';
import { exportReclamosExcel } from './components/reclamosExport';
import { type Complaint, STATUS_META } from './components/types';

export default function AdminReclamosPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [estado, setEstado] = useState('');
  const [fechaDesde, setFechaDesde] = useState('');
  const [fechaHasta, setFechaHasta] = useState('');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [selected, setSelected] = useState<Complaint | null>(null);
  const [updating, setUpdating] = useState(false);
  const [exporting, setExporting] = useState(false);

  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, unknown> = { page, size: pageSize };
      if (search) params.search = search;
      if (estado) params.estado = estado;
      if (fechaDesde) params.fechaDesde = fechaDesde;
      if (fechaHasta) params.fechaHasta = fechaHasta;
      const { data } = await axiosClient.get('/v1/admin/complaints', { params });
      setComplaints(data.content ?? []);
      setTotalElements(data.totalElements ?? 0);
      setTotalPages(data.totalPages ?? 0);
    } finally {
      setLoading(false);
    }
  }, [search, estado, fechaDesde, fechaHasta, page, pageSize]);

  useEffect(() => { fetchComplaints(); }, [fetchComplaints]);

  const handleUpdateStatus = async (newStatus: string, respuesta?: string) => {
    if (!selected) return;
    setUpdating(true);
    try {
      await axiosClient.put(`/v1/admin/complaints/${selected.id}/status`, { estado: newStatus, ...(respuesta ? { respuesta } : {}) });
      setSelected(null);
      fetchComplaints();
    } finally {
      setUpdating(false);
    }
  };

  const handleExport = async (fmt: 'excel' | 'pdf') => {
    setExporting(true);
    try {
      if (fmt === 'excel') {
        const params: Record<string, unknown> = { page: 0, size: 1000 };
        if (search) params.search = search;
        if (estado) params.estado = estado;
        if (fechaDesde) params.fechaDesde = fechaDesde;
        if (fechaHasta) params.fechaHasta = fechaHasta;
        const { data } = await axiosClient.get('/v1/admin/complaints', { params });
        const rows: Complaint[] = data.content ?? complaints;
        await exportReclamosExcel(rows, {
          Búsqueda: search,
          Estado: estado ? (STATUS_META[estado]?.label ?? estado) : '',
          Desde: fechaDesde,
          Hasta: fechaHasta,
        });
        return;
      }
      const desde = fechaDesde || new Date(new Date().getFullYear(), 0, 1).toISOString().slice(0, 10);
      const hasta = fechaHasta || new Date().toISOString().slice(0, 10);
      const { data } = await axiosClient.get(`/v1/admin/complaints/reporte/pdf?fechaDesde=${desde}&fechaHasta=${hasta}`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = `libro-reclamaciones_${new Date().toISOString().slice(0, 10)}.pdf`;
      a.click();
      window.URL.revokeObjectURL(url);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="w-full space-y-4 px-2.5 py-3 sm:space-y-5 sm:px-4 sm:py-4 pb-16 sm:pb-6">
      <ReclamosHeader total={totalElements} items={complaints} loading={loading} onRefresh={fetchComplaints} />
      <ReclamosFeedSection
        complaints={complaints} loading={loading} search={search} onSearch={(v) => { setSearch(v); setPage(0); }}
        estado={estado} onEstado={(v) => { setEstado(v); setPage(0); }} fechaDesde={fechaDesde} onFechaDesde={setFechaDesde}
        fechaHasta={fechaHasta} onFechaHasta={setFechaHasta} onExport={handleExport} exporting={exporting}
        page={page} pageSize={pageSize} totalElements={totalElements} totalPages={totalPages}
        onPageChange={setPage} onPageSizeChange={(s) => { setPageSize(s); setPage(0); }} onSelect={setSelected}
      />
      <ReclamoDetailModal selected={selected} onClose={() => setSelected(null)} updating={updating} onUpdateStatus={handleUpdateStatus} />
    </div>
  );
}
