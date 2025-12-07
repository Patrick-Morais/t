import { useState, useCallback } from 'react';
import { OrganizationStats } from '@/components/organizationSchema/homepage/OrganizationStats';
import { OrganizationSearch } from '@/components/organizationSchema/homepage/OrganizationSearch';
import { OrganizationFilters } from '@/components/organizationSchema/homepage/OrganizationFilters';
import { OrganizationGrid } from '@/components/organizationSchema/homepage/OrganizationGrid';
import { useOrganizations } from '@/components/organizationSchema/hooks/useOrganizations';
import { useOrganizationTypes } from '@/components/organizationSchema/hooks/useOrganizationTypes';
import { useOrganizationFilters } from '@/components/organizationSchema/hooks/useOrganizationFilters';
import { useInfiniteScroll } from '@/components/organizationSchema/hooks/useInfiniteScroll';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useDebounce } from '@/components/organizationSchema/hooks/useDebounce';
import { DEBOUNCE_DELAY, INFINITE_SCROLL_THRESHOLD } from '@/components/organizationSchema/constants/organization';
import { Loader2 } from 'lucide-react';
import React from 'react';

export default function OrganizationsPage() {
  const router = useRouter();
  
  const { 
    organizations, 
    stats, 
    initialLoading,
    filterLoading,
    refetch,
    hasNextPage,
    loadMore: loadMoreFromHook,
    applyFilters,
  } = useOrganizations();
  
  const { types: organizationTypes, loading: typesLoading } = useOrganizationTypes();
  
  const {
    searchTerm,
    setSearchTerm,
    activeOwnership,
    activeTypes,
    hasActiveFilters,
    toggleOwnership,
    toggleType,
    clearFilters: clearFiltersFromHook,
  } = useOrganizationFilters({
    organizationTypes,
    onApplyFilters: applyFilters,
  });

  const [filtersOpen, setFiltersOpen] = useState(false);
  const [paginationLoading, setPaginationLoading] = useState(false);
  
  const debouncedSearch = useDebounce(searchTerm, DEBOUNCE_DELAY);

  const handleSearchChange = useCallback(async () => {
    await applyFilters({
      organization_name: debouncedSearch || undefined,
    });
  }, [debouncedSearch]); // Sem applyFilters aqui!

  // Apply search when debounce completes
  React.useEffect(() => {
    handleSearchChange();
  }, [handleSearchChange]);

  const ownerCount = stats?.organizations_as_owner || 0;
  const memberCount = stats?.organizations_as_member || 0;

  const loadMore = async () => {
    if (paginationLoading || !hasNextPage) return;
    
    try {
      setPaginationLoading(true);
      await loadMoreFromHook();
    } catch (error) {
      toast.error('Erro ao carregar mais organizações');
    } finally {
      setPaginationLoading(false);
    }
  };

  const { sentinelRef } = useInfiniteScroll({
    hasMore: hasNextPage,
    isLoading: paginationLoading,
    onLoadMore: loadMore,
    threshold: INFINITE_SCROLL_THRESHOLD,
  });

  const clearFilters = async () => {
    await clearFiltersFromHook();
  };

  const handleEdit = (id: string) => {
    router.push(`/home/organizations/${id}/edit`);
  };

  const handleDelete = async (id: string) => {
    try {
      // TODO: await deleteOrganization(id);
      toast.success('Organização excluída com sucesso');
      refetch();
    } catch (error) {
      toast.error('Erro ao excluir organização');
    }
  };

  const handleLeave = async (id: string) => {
    try {
      // TODO: await leaveOrganization(id);
      toast.success('Você saiu da organização');
      refetch();
    } catch (error) {
      toast.error('Erro ao sair da organização');
    }
  };

  const handleLeaveWithTransfer = (id: string) => {
    router.push(`/home/organizations/${id}/transfer-ownership`);
  };

  const handleLeaveAutoTransfer = async (id: string) => {
    try {
      // TODO: await leaveOrganizationAutoTransfer(id);
      toast.success('Propriedade transferida automaticamente');
      refetch();
    } catch (error) {
      toast.error('Erro ao transferir propriedade');
    }
  };

  const handleCreateNew = () => {
    router.push('/home/create-organization');
  };

  const handleCardClick = (id: string) => {
    router.push(`/home/organization/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full px-4 sm:p-6 lg:p-15 pt-18 sm:pt-24 lg:pt-18">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-2">
            Organizações
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Gerencie suas organizações e colabore com sua equipe
          </p>
        </div>

        <div className="mb-8">
          <OrganizationStats stats={stats} loading={initialLoading} />
        </div>

        <div className="mb-8">
          <OrganizationSearch
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            onFilterClick={() => setFiltersOpen(true)}
            onCreateClick={handleCreateNew}
            hasActiveFilters={hasActiveFilters}
          />
        </div>

        {filterLoading && !initialLoading && (
          <div className="mb-4 flex items-center justify-center gap-2 text-sm text-purple-600 dark:text-purple-400">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Aplicando filtros...</span>
          </div>
        )}

        <div className={filterLoading && !initialLoading ? 'opacity-50 pointer-events-none transition-opacity' : 'transition-opacity'}>
          <OrganizationGrid
            organizations={organizations}
            loading={initialLoading}
            hasFilters={hasActiveFilters}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onLeave={handleLeave}
            onLeaveWithTransfer={handleLeaveWithTransfer}
            onLeaveAutoTransfer={handleLeaveAutoTransfer}
            onClearFilters={clearFilters}
            onCreateNew={handleCreateNew}
            onCardClick={handleCardClick}
          />
        </div>

        {hasNextPage && !initialLoading && (
          <div ref={sentinelRef} className="h-20 flex items-center justify-center">
            {paginationLoading && (
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600" />
            )}
          </div>
        )}

        <OrganizationFilters
          open={filtersOpen}
          onOpenChange={setFiltersOpen}
          activeFilters={{
            ownership: activeOwnership,
            types: activeTypes,
          }}
          onToggleOwnershipFilter={toggleOwnership}
          onToggleTypeFilter={toggleType}
          onClearFilters={() => {
            clearFilters();
            setFiltersOpen(false);
          }}
          ownerCount={ownerCount}
          memberCount={memberCount}
          organizationTypes={organizationTypes}
          typesLoading={typesLoading}
        />
      </div>
    </div>
  );
}