import { useState, useCallback } from 'react';
import { OrganizationType } from '@/types/organization';

interface UseOrganizationFiltersProps {
  organizationTypes: OrganizationType[];
  onApplyFilters: (filters: any) => Promise<void>;
}

export function useOrganizationFilters({ 
  organizationTypes, 
  onApplyFilters 
}: UseOrganizationFiltersProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeOwnership, setActiveOwnership] = useState<string[]>([]);
  const [activeTypes, setActiveTypes] = useState<string[]>([]);

  const hasActiveFilters = 
    searchTerm.length > 0 || 
    activeOwnership.length > 0 || 
    activeTypes.length > 0;

  const toggleOwnership = useCallback(async (value: string) => {
    const newOwnership = activeOwnership.includes(value)
      ? activeOwnership.filter(v => v !== value)
      : [...activeOwnership, value];
    
    setActiveOwnership(newOwnership);
    setActiveTypes([]); // Clear types when changing ownership
    
    let is_owner: boolean | undefined;
    if (newOwnership.includes('owner') && !newOwnership.includes('participant')) {
      is_owner = true;
    } else if (newOwnership.includes('participant') && !newOwnership.includes('owner')) {
      is_owner = false;
    }
    
    await onApplyFilters({ 
      is_owner,
      organization_types: undefined,
    });
  }, [activeOwnership, onApplyFilters]);

  const toggleType = useCallback(async (value: string) => {
    // Validate type value
    if (!organizationTypes.some(t => t.value === value)) {
      console.warn('Invalid organization type:', value);
      return;
    }

    const newTypes = activeTypes.includes(value)
      ? activeTypes.filter(v => v !== value)
      : [...activeTypes, value];
    
    setActiveTypes(newTypes);
    
    const organization_types = newTypes.length > 0 
      ? newTypes.join(',') 
      : undefined;
    
    await onApplyFilters({ organization_types });
  }, [activeTypes, organizationTypes, onApplyFilters]);

  const clearFilters = useCallback(async () => {
    setSearchTerm('');
    setActiveOwnership([]);
    setActiveTypes([]);
    
    await onApplyFilters({
      organization_name: undefined,
      owner_name: undefined,
      is_owner: undefined,
      organization_types: undefined,
      page: 1,
    });
  }, [onApplyFilters]);

  return {
    searchTerm,
    setSearchTerm,
    activeOwnership,
    activeTypes,
    hasActiveFilters,
    toggleOwnership,
    toggleType,
    clearFilters,
  };
}