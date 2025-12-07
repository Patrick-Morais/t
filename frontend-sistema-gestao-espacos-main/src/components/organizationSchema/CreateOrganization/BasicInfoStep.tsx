'use client';

import React from 'react';
import { Building2 } from 'lucide-react';
import { OrganizationBase, OrganizationType } from '@/types/organization';

interface BasicInfoStepProps {
  formData: Partial<OrganizationBase>;
  errors: Record<string, string>;
  updateField: (path: string, value: any) => void;
  organizationTypes: OrganizationType[];
}

export default function BasicInfoStep({
  formData,
  errors,
  updateField,
  organizationTypes,
}: BasicInfoStepProps) {
  const loading = organizationTypes.length === 0;

  return (
    <div className="flex-1 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 text-2xl font-semibold text-gray-900 dark:text-gray-50 mb-2">
          <Building2 className="w-7 h-7 text-violet-600" />
          Informações Básicas
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          Dados principais da sua organização
        </p>
      </div>

      <div className="space-y-4">
        {/* Nome da Organização */}
        <div>
          <label 
            htmlFor="org-name"
            className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-1.5"
          >
            Nome da Organização <span className="text-red-600">*</span>
          </label>
          <input
            id="org-name"
            type="text"
            value={formData.name || ''}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="Digite o nome da organização"
            className={`w-full px-3 py-2 bg-white dark:bg-slate-800 border rounded-lg text-gray-900 dark:text-gray-50 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-shadow ${
              errors['name'] ? 'border-red-500' : 'border-gray-300 dark:border-slate-600'
            }`}
          />
          {errors['name'] && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors['name']}</p>
          )}
        </div>

        {/* Email Institucional */}
        <div>
          <label 
            htmlFor="org-email"
            className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-1.5"
          >
            Email Institucional{' '}
            <span className="text-gray-500 text-xs font-normal">(opcional)</span>
          </label>
          <input
            id="org-email"
            type="email"
            value={formData.organization_email || ''}
            onChange={(e) => updateField('organization_email', e.target.value)}
            placeholder="contato@organizacao.com.br"
            className={`w-full px-3 py-2 bg-white dark:bg-slate-800 border rounded-lg text-gray-900 dark:text-gray-50 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-shadow ${
              errors['organization_email'] ? 'border-red-500' : 'border-gray-300 dark:border-slate-600'
            }`}
          />
          {errors['organization_email'] && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors['organization_email']}</p>
          )}
        </div>

        {/* Tipo de Organização */}
        <div>
          <label 
            htmlFor="org-type"
            className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-1.5"
          >
            Tipo de Organização <span className="text-red-600">*</span>
          </label>
          <select
            id="org-type"
            value={formData.organization_type_name || ''}
            onChange={(e) => updateField('organization_type_name', e.target.value)}
            disabled={loading}
            className={`w-full px-3 py-2 bg-white dark:bg-slate-800 border rounded-lg text-gray-900 dark:text-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-shadow disabled:opacity-50 disabled:cursor-not-allowed ${
              errors['organization_type_name'] ? 'border-red-500' : 'border-gray-300 dark:border-slate-600'
            }`}
          >
            {loading ? (
              <option value="">Carregando tipos...</option>
            ) : (
              <>
                <option value="">Selecione o tipo</option>
                {organizationTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </>
            )}
          </select>
          {errors['organization_type_name'] && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors['organization_type_name']}</p>
          )}
        </div>

        {/* Descrição */}
        <div>
          <label 
            htmlFor="org-description"
            className="block text-sm font-medium text-gray-900 dark:text-gray-50 mb-1.5"
          >
            Descrição da Organização
          </label>
          <textarea
            id="org-description"
            value={formData.description || ''}
            onChange={(e) => updateField('description', e.target.value)}
            placeholder="Descreva brevemente a organização, suas atividades principais..."
            rows={4}
            className={`w-full px-3 py-2 bg-white dark:bg-slate-800 border rounded-lg text-gray-900 dark:text-gray-50 placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent transition-shadow resize-y ${
              errors['description'] ? 'border-red-500' : 'border-gray-300 dark:border-slate-600'
            }`}
          />
          {errors['description'] && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {errors['description']}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}