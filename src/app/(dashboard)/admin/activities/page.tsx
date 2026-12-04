'use client';

import React, { useMemo, useState } from 'react';
import { useActivityStats, useDailyActivityFlow, useUserActivities } from '@/presentation/hooks/useAnalytics';
import { ActivitiesHeader } from './components/ActivitiesHeader';
import { ActivitiesStatsGrid } from './components/ActivitiesStatsGrid';
import { RealtimeActivitySection } from './components/RealtimeActivitySection';
import { ActivityFeedSection } from './components/ActivityFeedSection';

export default function ActivitiesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [activeType, setActiveType] = useState('all');
  const [activeStart, setActiveStart] = useState('');
  const [activeEnd, setActiveEnd] = useState('');
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(20);

  const { data: stats, isLoading: statsLoading, refetch: refetchStats } = useActivityStats();
  const { data: dailyFlow, refetch: refetchFlow } = useDailyActivityFlow();
  const { data, isLoading, isFetching, error, refetch: refetchActivities } = useUserActivities(
    activeType === 'all' ? undefined : activeType,
    activeStart || undefined,
    activeEnd || undefined,
    page,
    pageSize
  );

  const handleSelectType = (type: string) => {
    setSelectedType(type);
    setActiveType(type);
    setPage(0);
  };

  const handleApplyFilters = () => {
    setActiveType(selectedType);
    setActiveStart(startDate);
    setActiveEnd(endDate);
    setPage(0);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedType('all');
    setStartDate('');
    setEndDate('');
    setActiveType('all');
    setActiveStart('');
    setActiveEnd('');
    setPage(0);
  };

  const handlePageSizeChange = (nextSize: number) => {
    setPageSize(nextSize);
    setPage(0);
  };

  const handleRefresh = () => {
    void refetchStats();
    void refetchFlow();
    void refetchActivities();
  };

  const rawActivities = data?.content ?? [];
  const activities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return rawActivities;
    return rawActivities.filter((item) =>
      [item.title, item.propertyTitle, item.details, String(item.userId), item.type]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [rawActivities, searchQuery]);

  const hasActiveFilters = Boolean(
    searchQuery.trim() || activeType !== 'all' || activeStart || activeEnd
  );
  const totalCount = searchQuery.trim()
    ? activities.length
    : (data?.totalElements ?? rawActivities.length);

  return (
    <div className="w-full space-y-4 px-2.5 py-3 sm:space-y-5 sm:px-4 sm:py-4">
      <ActivitiesHeader isFetching={isFetching} onRefresh={handleRefresh} />
      <ActivitiesStatsGrid stats={stats} loading={statsLoading} />
      <RealtimeActivitySection dailyFlow={dailyFlow} />
      <ActivityFeedSection
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedType={selectedType}
        onSelectType={handleSelectType}
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
        onApplyFilters={handleApplyFilters}
        onClearFilters={handleClearFilters}
        hasActiveFilters={hasActiveFilters}
        activities={activities}
        totalCount={totalCount}
        page={page}
        pageSize={pageSize}
        onPageSizeChange={handlePageSizeChange}
        onPageChange={setPage}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
}