'use client';

import React, { useEffect, useRef, useState } from 'react';

export interface FlowSeriesPoint {
  date: string;
  label: string;
  value: number;
}

interface RealtimeFlowCanvasProps {
  series: FlowSeriesPoint[];
  maxVal: number;
}

export function RealtimeFlowCanvas({ series, maxVal }: RealtimeFlowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dim, setDim] = useState({ w: 0, h: 0 });
  const [hovered, setHovered] = useState<{ x: number; y: number; label: string; value: number; index: number } | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const sync = () => setDim({ w: el.clientWidth, h: el.clientHeight });
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !dim.w || !dim.h) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = dim.w * dpr;
    canvas.height = dim.h * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, dim.w, dim.h);

    const pad = { top: 16, right: 16, bottom: 26, left: 36 };
    const plotW = Math.max(10, dim.w - pad.left - pad.right);
    const plotH = Math.max(10, dim.h - pad.top - pad.bottom);
    const scaleMax = Math.max(4, maxVal);

    ctx.strokeStyle = '#eef2f6';
    ctx.lineWidth = 1;
    ctx.font = '11px system-ui, -apple-system, sans-serif';
    for (let i = 0; i <= 4; i++) {
      const ratio = i / 4;
      const y = pad.top + plotH - ratio * plotH;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(pad.left + plotW, y);
      ctx.stroke();
      ctx.fillStyle = '#94a3b8';
      ctx.textAlign = 'right';
      ctx.fillText(String(Math.round(scaleMax * ratio)), pad.left - 8, y + 4);
    }

    if (series.length > 0) {
      const stepX = series.length > 1 ? plotW / (series.length - 1) : 0;
      const pts = series.map((pt, idx) => ({
        x: series.length > 1 ? pad.left + idx * stepX : pad.left + plotW / 2,
        y: pad.top + plotH - (pt.value / scaleMax) * plotH,
        ...pt,
        index: idx,
      }));

      const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + plotH);
      grad.addColorStop(0, 'rgba(34, 197, 94, 0.16)');
      grad.addColorStop(1, 'rgba(34, 197, 94, 0.0)');
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pad.top + plotH);
      pts.forEach((p) => ctx.lineTo(p.x, p.y));
      ctx.lineTo(pts[pts.length - 1].x, pad.top + plotH);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2;
      ctx.stroke();

      const lblStep = Math.max(1, Math.ceil(pts.length / 6));
      pts.forEach((p, idx) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, hovered?.index === idx ? 4.5 : 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#22c55e';
        ctx.fill();
        if (idx % lblStep === 0 || idx === pts.length - 1) {
          ctx.fillStyle = '#94a3b8';
          ctx.textAlign = 'center';
          ctx.fillText(p.label, p.x, dim.h - 7);
        }
      });
    }
    ctx.restore();
  }, [dim, hovered, maxVal, series]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!series.length) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const padLeft = 36;
    const padRight = 16;
    const plotW = Math.max(10, rect.width - padLeft - padRight);
    const stepX = series.length > 1 ? plotW / (series.length - 1) : 0;

    let hit = 0;
    let best = Infinity;
    series.forEach((_, idx) => {
      const px = series.length > 1 ? padLeft + idx * stepX : padLeft + plotW / 2;
      const dist = Math.abs(mx - px);
      if (dist < best) {
        best = dist;
        hit = idx;
      }
    });

    const scaleMax = Math.max(4, maxVal);
    const padTop = 16;
    const padBottom = 26;
    const plotH = Math.max(10, rect.height - padTop - padBottom);
    setHovered({
      x: series.length > 1 ? padLeft + hit * stepX : padLeft + plotW / 2,
      y: padTop + plotH - (series[hit].value / scaleMax) * plotH,
      label: series[hit].label,
      value: series[hit].value,
      index: hit,
    });
  };

  return (
    <div ref={containerRef} onMouseMove={handleMove} onMouseLeave={() => setHovered(null)} className="relative h-[240px] w-full rounded-xl border border-slate-100 bg-white">
      <canvas ref={canvasRef} className="block h-full w-full" />
      {hovered && (
        <div
          style={{
            left: `${Math.min(Math.max(hovered.x, 65), Math.max(dim.w - 65, 65))}px`,
            top: `${Math.max(hovered.y - 42, 8)}px`,
          }}
          className="pointer-events-none absolute -translate-x-1/2 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs shadow-sm"
        >
          <p className="font-semibold text-slate-800">{hovered.label}</p>
          <p className="font-bold text-emerald-600 tabular-nums">{hovered.value} actividades</p>
        </div>
      )}
    </div>
  );
}