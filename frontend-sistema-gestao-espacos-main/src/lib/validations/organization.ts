// lib/validations/organization.ts
import { z } from 'zod';

// Schema para o endereço (com nomes corretos)
export const addressSchema = z.object({
  zip_code: z.string()
    .min(9, 'CEP deve conter 9 caracteres')
    .regex(/^\d{5}-\d{3}$/, 'CEP inválido. Use o formato: 00000-000'),
  street: z.string()
    .min(3, 'Rua/Avenida deve ter no mínimo 3 caracteres')
    .max(100, 'Rua/Avenida deve ter no máximo 100 caracteres'),
  number: z.string()
    .min(1, 'Número é obrigatório')
    .max(10, 'Número deve ter no máximo 10 caracteres'),
  complement: z.string()
    .max(50, 'Complemento deve ter no máximo 50 caracteres')
    .optional(),
  neighborhood: z.string()
    .min(3, 'Bairro deve ter no mínimo 3 caracteres')
    .max(50, 'Bairro deve ter no máximo 50 caracteres'),
  city: z.string()
    .min(3, 'Cidade deve ter no mínimo 3 caracteres')
    .max(50, 'Cidade deve ter no máximo 50 caracteres'),
  state: z.string()
    .length(2, 'Estado deve ter 2 caracteres')
    .regex(/^[A-Z]{2}$/, 'Estado inválido'),
});

// Schema para informações básicas (Step 1) - NOMES CORRETOS
export const basicInfoSchema = z.object({
  name: z.string()
    .min(3, 'Nome da organização deve ter no mínimo 3 caracteres')
    .max(70, 'Nome da organização deve ter no máximo 70 caracteres'),
  organization_email: z.string()
    .email('Email inválido')
    .optional()
    .or(z.literal('')),
  organization_type_name: z.string()
    .min(1, 'Tipo de organização é obrigatório'),
  description: z.string()
    .max(500, 'Descrição deve ter no máximo 500 caracteres')
    .optional(),
});

// Schema completo da organização - NOMES CORRETOS
export const organizationSchema = z.object({
  name: z.string()
    .min(3, 'Nome da organização deve ter no mínimo 3 caracteres')
    .max(70, 'Nome da organização deve ter no máximo 70 caracteres'),
  organization_email: z.string()
    .email('Email inválido')
    .optional()
    .or(z.literal('')),
  organization_type_name: z.string()
    .min(1, 'Tipo de organização é obrigatório'),
  description: z.string()
    .max(500, 'Descrição deve ter no máximo 500 caracteres')
    .optional(),
  organization_color: z.string()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'Cor deve estar no formato #RRGGBB'),
  organization_address: addressSchema,
});

// Tipos inferidos dos schemas
export type BasicInfo = z.infer<typeof basicInfoSchema>;
export type Address = z.infer<typeof addressSchema>;
export type OrganizationFormData = z.infer<typeof organizationSchema>;