'use client';

import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { useAdminSearch } from './hooks/useAdminSearch';
import { SearchInput, SearchResults } from './components';

export function AdminSearch() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const {
    query,
    shouldShowResults,
    filteredRoutes,
    hasResults,
    activeIndex,
    inputRef,
    containerRef,
    handleChange,
    handleKeyDown,
    handleFocus,
    clearSearch,
    selectRoute,
    setActiveIndex,
  } = useAdminSearch();

  useEffect(() => {
    if (mobileOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [mobileOpen, inputRef]);

  const handleSelectAndClose = (route: Parameters<typeof selectRoute>[0]) => {
    selectRoute(route);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Botón compacto de lupa solo en móvil (< 640px) */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Buscar módulos"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--text-admin-sidebar-muted)] transition-colors hover:bg-[var(--bg-admin-sidebar-hover)] hover:text-[var(--text-admin-sidebar)] sm:hidden"
      >
        <Search className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Buscador expandido en móvil o fijo en tablet/escritorio */}
      <div
        ref={containerRef}
        className={
          mobileOpen
            ? 'fixed inset-x-0 top-0 z-50 flex h-16 items-center gap-2 border-b border-[var(--border-admin-sidebar)] bg-[var(--bg-admin-sidebar)] px-3 sm:static sm:inset-auto sm:z-auto sm:h-auto sm:w-full sm:max-w-md sm:border-0 sm:bg-transparent sm:p-0 lg:max-w-xl'
            : 'relative hidden w-full min-w-0 max-w-md sm:block lg:max-w-xl'
        }
      >
        <div className="relative w-full min-w-0">
          <SearchInput
            inputRef={inputRef}
            query={query}
            shouldShowResults={shouldShowResults}
            hasResults={hasResults}
            activeIndex={activeIndex}
            onChange={handleChange}
            onFocus={handleFocus}
            onKeyDown={handleKeyDown}
            onClear={clearSearch}
          />

          <SearchResults
            shouldShowResults={shouldShowResults}
            hasResults={hasResults}
            query={query}
            routes={filteredRoutes}
            activeIndex={activeIndex}
            onHover={setActiveIndex}
            onSelect={handleSelectAndClose}
          />
        </div>

        {mobileOpen && (
          <button
            type="button"
            onClick={() => {
              clearSearch();
              setMobileOpen(false);
            }}
            aria-label="Cerrar búsqueda"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--text-admin-sidebar-muted)] hover:bg-[var(--bg-admin-sidebar-hover)] hover:text-white sm:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
    </>
  );
}