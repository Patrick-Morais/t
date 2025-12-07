import { z } from 'zod';

export const updateProfileSchema = z.object({
  firstName: z
    .string()
    .min(1, 'Primeiro nome é obrigatório')
    .min(2, 'Primeiro nome deve ter pelo menos 2 caracteres')
    .max(30, 'Primeiro nome deve ter no máximo 30 caracteres')
    .regex(/^[a-zA-ZÀ-ÿ\s]+$/, 'Primeiro nome deve conter apenas letras'),
  lastName: z
    .string()
    .min(1, 'Sobrenome é obrigatório')
    .min(2, 'Sobrenome deve ter pelo menos 2 caracteres')
    .max(30, 'Sobrenome deve ter no máximo 30 caracteres')
    .regex(/^[a-zA-ZÀ-ÿ\s]+$/, 'Sobrenome deve conter apenas letras'),
  phone: z
    .string()
    .optional()
    .refine((phone) => {
      if (!phone || phone === '') return true;
      
      const cleaned = phone.replace(/\D/g, '');
      return cleaned.length === 10 || cleaned.length === 11;
    }, 'Telefone deve ter 10 ou 11 dígitos'),
  // Email e birthDate não estão aqui pois não podem ser editados
});

export type UpdateProfileData = z.infer<typeof updateProfileSchema>;
export type UpdateProfileErrors = Partial<Record<keyof UpdateProfileData, string>>;