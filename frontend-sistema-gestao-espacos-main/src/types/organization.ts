
// BASE - campos que você envia (POST/PATCH)
export interface OrganizationBase {
  name: string;
  description: string;
  organization_email: string;
  organization_address: {
    zip_code: string;
    street: string;
    number: string;
    complement: string;
    neighborhood: string;
    city: string;
    state: string;
    country: string;
  };
  organization_type_name: OrganizationTypeValue;
  organization_color: string;
}

// COMPLETA - o que vem do GET (adiciona metadados)
export interface Organization extends OrganizationBase {
  id: string;
  created_at: string;
  updated_at: string;
}

// Interface para os tipos de organização que vêm da API
export interface OrganizationType {
  value: OrganizationTypeValue;
  label: string;
}

export interface ListOrganization{
  count: string,
  next: null,
  previous: null,
  results: {
    stats: statsOrganization,
    filters_applied?: {
      ORGANIZATION_TYPE?: OrganizationTypeValue[];
    }
    results: CardOrganization[]
  }
}

export interface statsOrganization{
  "total_organizations": number,
  "organizations_as_owner": number,
  "organizations_as_member": number
}

export interface CardOrganization {
  id: string;
  name: string;
  organization_color: string;
  owner_name: string;
  is_owner: boolean;
  organization_type_name: OrganizationTypeValue;
}

// Tipo mais específico baseado no enum da API
export type OrganizationTypeValue = 
  | "empresa"
  | "escola"
  | "universidade"
  | "saude"
  | "comercio"
  | "industria"
  | "servicos"
  | "governo"
  | "ong"
  | "outro";

export const BRAZILIAN_STATES = [
  { value: 'AC', label: 'Acre' },
  { value: 'AL', label: 'Alagoas' },
  { value: 'AP', label: 'Amapá' },
  { value: 'AM', label: 'Amazonas' },
  { value: 'BA', label: 'Bahia' },
  { value: 'CE', label: 'Ceará' },
  { value: 'DF', label: 'Distrito Federal' },
  { value: 'ES', label: 'Espírito Santo' },
  { value: 'GO', label: 'Goiás' },
  { value: 'MA', label: 'Maranhão' },
  { value: 'MT', label: 'Mato Grosso' },
  { value: 'MS', label: 'Mato Grosso do Sul' },
  { value: 'MG', label: 'Minas Gerais' },
  { value: 'PA', label: 'Pará' },
  { value: 'PB', label: 'Paraíba' },
  { value: 'PR', label: 'Paraná' },
  { value: 'PE', label: 'Pernambuco' },
  { value: 'PI', label: 'Piauí' },
  { value: 'RJ', label: 'Rio de Janeiro' },
  { value: 'RN', label: 'Rio Grande do Norte' },
  { value: 'RS', label: 'Rio Grande do Sul' },
  { value: 'RO', label: 'Rondônia' },
  { value: 'RR', label: 'Roraima' },
  { value: 'SC', label: 'Santa Catarina' },
  { value: 'SP', label: 'São Paulo' },
  { value: 'SE', label: 'Sergipe' },
  { value: 'TO', label: 'Tocantins' },
] as const;


export interface ViaCEPResponse {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

// Parâmetros de filtro da API
export interface OrganizationFilters {
  page?: number;
  page_size?: number;
  organization_types?: string; // "empresa,escola,universidade"
  is_owner?: boolean;
  organization_name?: string;
  owner_name?: string;
}

