import axiosInstance from "@/lib/axiosInstance";
import { 
  OrganizationType, 
  OrganizationBase,   // ← usa no POST/PATCH
  Organization,       // ← usa no GET (retorno)
  ListOrganization,
  statsOrganization,
  ViaCEPResponse
} from "@/types/organization";
import { OrganizationFilters } from "@/types/organization";


// GET - Tipos de Organização
export const getOrganizationTypes = async (): Promise<OrganizationType[]> => {
  try {
    const { data } = await axiosInstance.get<OrganizationType[]>("/organizations/types/");
    return data;

  } catch (error) {
    console.error("Erro ao buscar tipos:", error);
    throw error;
  }
};


// GET - Lista de Organizações do usuário COM FILTROS
export const getListOrganizations = async (
  filters?: OrganizationFilters
): Promise<ListOrganization> => {
  try {
    // Constrói query params
    const params = new URLSearchParams();
    
    if (filters?.page) {
      params.append('page', filters.page.toString());
    }
    
    if (filters?.page_size) {
      params.append('page_size', filters.page_size.toString());
    }
    
    if (filters?.organization_types) {
      params.append('organization_types', filters.organization_types);
    }
    
    if (filters?.is_owner !== undefined) {
      params.append('is_owner', filters.is_owner.toString());
    }
    
    if (filters?.organization_name) {
      params.append('organization_name', filters.organization_name);
    }
    
    if (filters?.owner_name) {
      params.append('owner_name', filters.owner_name);
    }

    const queryString = params.toString();
    const url = queryString 
      ? `/organizations/my-organizations/?${queryString}`
      : '/organizations/my-organizations/';

    const { data } = await axiosInstance.get<ListOrganization>(url);
    return data;
    
  } catch (error) {
    console.error("Erro ao buscar lista de organizações:", error);
    throw error;
  }
};


// GET - Estatísticas de Organizações do usuário
export const getOrganizationStats = async (): Promise<statsOrganization> => {
  try {
    const { data } = await axiosInstance.get<statsOrganization>("/organizations/my-organizations/stats/");
    return data;

  } catch (error) {
    console.error("Erro ao buscar estatísticas de organizações:", error);
    throw error;
  }
};


// POST - envia Base de dados para criação, retorna Organization completa
export const postOrganization = async (org: OrganizationBase): Promise<Organization> => {
  try {
    const { data } = await axiosInstance.post<{ message: string; organization: Organization }>("/organizations/create/", org);    
    return data.organization;

  } catch (error) {
    console.error("Erro ao criar organização:", error);
    throw error;
  }
};


// PATCH - envia campos parciais da Base, retorna Organization
export const updateOrganization = async (id: string, org: Partial<OrganizationBase>): Promise<Organization> => {
  try {
    const { data } = await axiosInstance.patch<Organization>(`/organizations/${id}/update`, org);
    return data;

  } catch (error) {
    console.error("Erro ao atualizar organização:", error);
    throw error;
  }
};

// DELETE
export const deleteOrganization = async (id: string): Promise<void> => {
  try {
    await axiosInstance.delete(`/organizations/${id}/delete/`);

  } catch (error) {
    console.error("Erro ao deletar organização:", error);
    throw error;
  }
};

 
// /**
//  * Busca uma organização específica por ID
//  */
// export const getOrganizationById = async (id: string): Promise<FormData> => {
//   try {
//     const response = await axiosInstance.get<FormData>(`/organizations/${id}/`);
//     return response.data;

//   } catch (error) {
//     console.error("Error fetching organization:", error);
//     throw error;
//   }
// };


// Busca endereço pelo CEP usando a API ViaCEP
export async function fetchAddressByCEP(cep: string): Promise<ViaCEPResponse | null> {
  try {
    // Remove formatação (hífen)
    const cleanCEP = cep.replace(/\D/g, '');

    // Valida se tem 8 dígitos
    if (cleanCEP.length !== 8) {
      return null;
    }

    const response = await fetch(`https://viacep.com.br/ws/${cleanCEP}/json/`);
    
    if (!response.ok) {
      return null;
    }

    const data: ViaCEPResponse = await response.json();

    // ViaCEP retorna {erro: true} quando não encontra
    if (data.erro) {
      return null;
    }

    return data;
  } catch (error) {
    console.error('Erro ao buscar CEP:', error);
    return null;
  }
}
