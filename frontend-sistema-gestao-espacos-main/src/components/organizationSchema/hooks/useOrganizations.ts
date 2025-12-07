import { useState, useEffect, useCallback } from 'react';
import { getListOrganizations } from '@/services/organizationService';
import { CardOrganization, statsOrganization, OrganizationFilters } from '@/types/organization';
import { toast } from 'sonner';

interface UseOrganizationsReturn {
  organizations: CardOrganization[];
  stats: statsOrganization | null;
  initialLoading: boolean;
  filterLoading: boolean;
  totalCount: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  currentPage: number;
  refetch: (filters?: OrganizationFilters) => Promise<void>;
  loadMore: () => Promise<void>;
  applyFilters: (filters: Partial<OrganizationFilters>) => Promise<void>;
  currentFilters: OrganizationFilters;
}

export function useOrganizations(
  initialFilters?: OrganizationFilters
): UseOrganizationsReturn {
  const [organizations, setOrganizations] = useState<CardOrganization[]>([]);
  const [stats, setStats] = useState<statsOrganization | null>(null);
  
  // Renamed for clarity
  const [initialLoading, setInitialLoading] = useState(true);
  const [filterLoading, setFilterLoading] = useState(false);
  
  const [currentFilters, setCurrentFilters] = useState<OrganizationFilters>(
    initialFilters || { page: 1, page_size: 15 }
  );
  
  const [totalCount, setTotalCount] = useState(0);
  const [nextPage, setNextPage] = useState<string | null>(null);
  const [previousPage, setPreviousPage] = useState<string | null>(null);

  const fetchOrganizations = useCallback(async (
    filters?: OrganizationFilters,
    useFilterLoading: boolean = false
  ) => {
    try {
      if (useFilterLoading) {
        setFilterLoading(true);
      } else {
        setInitialLoading(true);
      }
      
      const filtersToUse = filters || currentFilters;
      setCurrentFilters(filtersToUse);
      
      const data = await getListOrganizations(filtersToUse);
      
      setOrganizations(data.results.results);
      setStats(data.results.stats);
      setTotalCount(parseInt(data.count));
      setNextPage(data.next);
      setPreviousPage(data.previous);

    } catch (err) {
      const error = err as Error;
      toast.error('Erro ao carregar organizações');
      console.error('Erro ao buscar organizações:', error);
    } finally {
      if (useFilterLoading) {
        setFilterLoading(false);
      } else {
        setInitialLoading(false);
      }
    }
  }, []); // Dependências vazias - evita loop infinito

  const applyFilters = useCallback(async (newFilters: Partial<OrganizationFilters>) => {
    setCurrentFilters(prev => {
      const updatedFilters = {
        ...prev,
        ...newFilters,
        page: 1,
      };
      
      // Chama fetch com os novos filtros
      fetchOrganizations(updatedFilters, true);
      
      return updatedFilters;
    });
  }, [fetchOrganizations]);

  const refetch = useCallback(async (filters?: OrganizationFilters) => {
    await fetchOrganizations(filters, false);
  }, [fetchOrganizations]);

  const loadMore = useCallback(async () => {
    if (!nextPage || initialLoading || filterLoading) return;

    try {
      setFilterLoading(true);
      
      setCurrentFilters(prev => {
        const nextPageFilters = {
          ...prev,
          page: (prev.page || 1) + 1,
        };
        
        // Busca próxima página
        getListOrganizations(nextPageFilters).then(data => {
          setOrganizations(prevOrgs => [...prevOrgs, ...data.results.results]);
          setNextPage(data.next);
          setPreviousPage(data.previous);
          setFilterLoading(false);
        }).catch(err => {
          toast.error('Erro ao carregar mais organizações');
          console.error('Erro ao carregar mais:', err);
          setFilterLoading(false);
        });
        
        return nextPageFilters;
      });
      
    } catch (err) {
      toast.error('Erro ao carregar mais organizações');
      console.error('Erro ao carregar mais:', err);
      setFilterLoading(false);
    }
  }, [nextPage, initialLoading, filterLoading]);

  // Initial fetch - apenas uma vez
  useEffect(() => {
    fetchOrganizations(undefined, false);
  }, [fetchOrganizations]); // fetchOrganizations é estável

  return {
    organizations,
    stats,
    initialLoading,
    filterLoading,
    totalCount,
    hasNextPage: !!nextPage,
    hasPreviousPage: !!previousPage,
    currentPage: currentFilters.page || 1,
    refetch,
    loadMore,
    applyFilters,
    currentFilters,
  };
}