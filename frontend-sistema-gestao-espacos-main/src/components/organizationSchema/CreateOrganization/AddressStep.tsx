'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { fetchAddressByCEP } from '@/services/organizationService';
import { BRAZILIAN_STATES, OrganizationBase } from '@/types/organization';

interface AddressStepProps {
  formData: Partial<OrganizationBase>;
  errors: Record<string, string>;
  updateField: (path: string, value: any) => void;
}

export default function AddressStep({
  formData,
  errors,
  updateField,
}: AddressStepProps) {
  const [loadingCEP, setLoadingCEP] = useState(false);

  const formatCEP = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    return numbers.replace(/(\d{5})(\d)/, '$1-$2').slice(0, 9);
  };

  // Busca CEP usando o SERVICE
  const handleFetchCEP = async (cep: string) => {
    try {
      setLoadingCEP(true);
      
      const data = await fetchAddressByCEP(cep);

      if (!data) {
        toast.error('CEP não encontrado', {
          description: 'Verifique o CEP digitado e tente novamente.',
        });
        return;
      }

      // Preenche os campos
      updateField('organization_address.street', data.logradouro || '');
      updateField('organization_address.neighborhood', data.bairro || '');
      updateField('organization_address.city', data.localidade || '');
      updateField('organization_address.state', data.uf || '');

      toast.success('CEP encontrado!', {
        description: 'Endereço preenchido automaticamente.',
      });

    } catch (error) {
      toast.error('Erro ao buscar CEP', {
        description: 'Não foi possível buscar o endereço. Tente novamente.',
      });
    } finally {
      setLoadingCEP(false);
    }
  };

  const handleCEPChange = (value: string) => {
    const formatted = formatCEP(value);
    updateField('organization_address.zip_code', formatted);

    // Busca automática quando completar 9 caracteres
    if (formatted.length === 9) {
      handleFetchCEP(formatted);
    }
  };

  const address = formData.organization_address || {
    zip_code: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: '',
    country: 'Brasil',
  };
  
  // Define o país como Brasil se ainda não estiver definido
  useEffect(() => {
    if (!formData.organization_address?.country) {
      updateField('organization_address.country', 'Brasil');
    }
  }, []);

  return (
    <div className="flex-1 p-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 text-2xl font-semibold text-gray-900 dark:text-gray-50 mb-2">
          <MapPin className="w-7 h-7 text-violet-600" />
          Endereço
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          Localização da sua organização
        </p>
      </div>

      <div className="space-y-4">
        {/* CEP com busca automática */}
        <div>
          <label 
            htmlFor="address-zip"
            className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-1.5"
          >
            CEP <span className="text-red-600">*</span>
          </label>
          <div className="relative">
            <input
              id="address-zip"
              type="text"
              value={address.zip_code}
              onChange={(e) => handleCEPChange(e.target.value)}
              placeholder="00000-000"
              maxLength={9}
              disabled={loadingCEP}
              className={`w-full px-3 py-2 bg-white dark:bg-slate-800 border rounded-lg text-gray-900 dark:text-gray-50 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-shadow disabled:opacity-50 disabled:cursor-not-allowed ${
                errors['organization_address.zip_code'] ? 'border-red-500' : 'border-gray-300 dark:border-slate-600'
              }`}
            />
            {loadingCEP && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <Loader2 className="w-5 h-5 text-violet-600 animate-spin" />
              </div>
            )}
          </div>
          {errors['organization_address.zip_code'] && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors['organization_address.zip_code']}
            </p>
          )}
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            O endereço será preenchido automaticamente após digitar o CEP
          </p>
        </div>

        {/* Rua e Número */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label 
              htmlFor="address-street"
              className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-1.5"
            >
              Rua/Avenida <span className="text-red-600">*</span>
            </label>
            <input
              id="address-street"
              type="text"
              value={address.street}
              onChange={(e) => updateField('organization_address.street', e.target.value)}
              placeholder="Nome da rua"
              className={`w-full px-3 py-2 bg-white dark:bg-slate-800 border rounded-lg text-gray-900 dark:text-gray-50 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-shadow ${
                errors['organization_address.street'] ? 'border-red-500' : 'border-gray-300 dark:border-slate-600'
              }`}
            />
            {errors['organization_address.street'] && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors['organization_address.street']}
              </p>
            )}
          </div>
          <div>
            <label 
              htmlFor="address-number"
              className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-1.5"
            >
              Número <span className="text-red-600">*</span>
            </label>
            <input
              id="address-number"
              type="text"
              value={address.number}
              onChange={(e) => updateField('organization_address.number', e.target.value)}
              placeholder="123"
              className={`w-full px-3 py-2 bg-white dark:bg-slate-800 border rounded-lg text-gray-900 dark:text-gray-50 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-shadow ${
                errors['organization_address.number'] ? 'border-red-500' : 'border-gray-300 dark:border-slate-600'
              }`}
            />
            {errors['organization_address.number'] && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors['organization_address.number']}
              </p>
            )}
          </div>
        </div>

        {/* Complemento */}
        <div>
          <label 
            htmlFor="address-complement"
            className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-1.5"
          >
            Complemento{' '}
            <span className="text-gray-500 text-xs font-normal">(opcional)</span>
          </label>
          <input
            id="address-complement"
            type="text"
            value={address.complement || ''}
            onChange={(e) => updateField('organization_address.complement', e.target.value)}
            placeholder="Sala, andar, bloco..."
            className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg text-gray-900 dark:text-gray-50 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-shadow"
          />
        </div>

        {/* Bairro e Cidade */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label 
              htmlFor="address-neighborhood"
              className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-1.5"
            >
              Bairro <span className="text-red-600">*</span>
            </label>
            <input
              id="address-neighborhood"
              type="text"
              value={address.neighborhood}
              onChange={(e) => updateField('organization_address.neighborhood', e.target.value)}
              placeholder="Nome do bairro"
              className={`w-full px-3 py-2 bg-white dark:bg-slate-800 border rounded-lg text-gray-900 dark:text-gray-50 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-shadow ${
                errors['organization_address.neighborhood'] ? 'border-red-500' : 'border-gray-300 dark:border-slate-600'
              }`}
            />
            {errors['organization_address.neighborhood'] && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors['organization_address.neighborhood']}
              </p>
            )}
          </div>
          <div>
            <label 
              htmlFor="address-city"
              className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-1.5"
            >
              Cidade <span className="text-red-600">*</span>
            </label>
            <input
              id="address-city"
              type="text"
              value={address.city}
              onChange={(e) => updateField('organization_address.city', e.target.value)}
              placeholder="Nome da cidade"
              className={`w-full px-3 py-2 bg-white dark:bg-slate-800 border rounded-lg text-gray-900 dark:text-gray-50 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-shadow ${
                errors['organization_address.city'] ? 'border-red-500' : 'border-gray-300 dark:border-slate-600'
              }`}
            />
            {errors['organization_address.city'] && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors['organization_address.city']}
              </p>
            )}
          </div>
        </div>

        {/* Estado e País */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label 
              htmlFor="address-state"
              className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-1.5"
            >
              Estado <span className="text-red-600">*</span>
            </label>
            <select
              id="address-state"
              value={address.state}
              onChange={(e) => updateField('organization_address.state', e.target.value)}
              className={`w-full px-3 py-2 bg-white dark:bg-slate-800 border rounded-lg text-gray-900 dark:text-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-shadow ${
                errors['organization_address.state'] ? 'border-red-500' : 'border-gray-300 dark:border-slate-600'
              }`}
            >
              <option value="">Selecione</option>
              {BRAZILIAN_STATES.map((state) => (
                <option key={state.value} value={state.value}>
                  {state.label}
                </option>
              ))}
            </select>
            {errors['organization_address.state'] && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors['organization_address.state']}
              </p>
            )}
          </div>
          <div>
            <label 
              htmlFor="address-country"
              className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-1.5"
            >
              País <span className="text-red-600">*</span>
            </label>
            <input
              id="address-country"
              type="text"
              value="Brasil"
              disabled
              className="w-full px-3 py-2 bg-gray-100 dark:bg-slate-700 border border-gray-300 dark:border-slate-600 rounded-lg text-gray-900 dark:text-gray-50 cursor-not-allowed opacity-75"
            />
          </div>
        </div>
      </div>
    </div>
  );
}