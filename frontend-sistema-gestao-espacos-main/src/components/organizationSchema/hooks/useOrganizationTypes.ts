import { useState, useEffect } from 'react';
import { getOrganizationTypes } from '@/services/organizationService';
import { OrganizationType } from '@/types/organization';

interface UseOrganizationTypesReturn {
  types: OrganizationType[];
  loading: boolean;
  error: Error | null;
}

export function useOrganizationTypes(): UseOrganizationTypesReturn {
  const [types, setTypes] = useState<OrganizationType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchTypes = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const data = await getOrganizationTypes();
        setTypes(data);
        
      } catch (err) {
        const error = err as Error;
        setError(error);
        console.error('Erro ao buscar tipos de organização:', error);
        
        // Fallback: tipos padrão caso a API falhe
        setTypes([
          { value: 'empresa', label: 'Empresa' },
          { value: 'escola', label: 'Escola' },
          { value: 'universidade', label: 'Universidade' },
          { value: 'saude', label: 'Saúde' },
          { value: 'comercio', label: 'Comércio' },
          { value: 'industria', label: 'Indústria' },
          { value: 'servicos', label: 'Serviços' },
          { value: 'governo', label: 'Governo' },
          { value: 'ong', label: 'ONG' },
          { value: 'outro', label: 'Outro' },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchTypes();
  }, []);

  return { types, loading, error };
}