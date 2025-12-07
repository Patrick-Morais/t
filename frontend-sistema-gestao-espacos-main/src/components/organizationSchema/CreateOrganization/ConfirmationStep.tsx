'use client';

import React from 'react';
import { CheckCircle2, Palette, NotebookPen } from 'lucide-react';
import { OrganizationBase, OrganizationType } from '@/types/organization';
import { PRESET_COLORS } from '@/types/colors';

interface ConfirmationStepProps {
  formData: Partial<OrganizationBase>;
  updateField: (path: string, value: any) => void;
  organizationTypes: OrganizationType[];
}

export default function ConfirmationStep({
  formData,
  updateField,
  organizationTypes,
}: ConfirmationStepProps) {
  // Função para buscar o label do tipo
  const getOrganizationTypeLabel = (value: string | undefined): string => {
    if (!value) return 'Tipo de Organização';
    const type = organizationTypes.find(t => t.value === value);
    return type?.label || value;
  };

  // Função para truncar texto
  const truncateText = (text: string | undefined, maxLength: number): string => {
    if (!text) return 'Não informado';
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
  };

  // Formata o endereço incluindo país
  const formatAddress = () => {
    const addr = formData.organization_address;
    if (!addr) return 'Não informado';

    const parts = [
      addr.street,
      addr.number,
      addr.complement,
      addr.neighborhood,
      addr.city,
      addr.state,
      addr.country,
    ].filter(Boolean);
    
    const fullAddress = parts.length > 0 ? parts.join(', ') : 'Não informado';
    return truncateText(fullAddress, 80);
  };

  // Gera iniciais do nome (melhorado)
  const getInitials = (name: string = '') => {
    const words = name.trim().split(/\s+/).filter(word => word.length > 0);
    if (words.length === 0) return 'OR';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  };

  // Usa o campo correto: organization_color
  const selectedColor = formData.organization_color || '#6366f1';
  const colorName = PRESET_COLORS.find(c => c.hex === selectedColor)?.name || 'Personalizada';

  // Ajusta tamanho do texto das iniciais dinamicamente
  const initials = getInitials(formData.name);
  const textSizeClass = initials.length === 1 ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl';

  return (
    <div className="p-2 flex-1 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 text-2xl font-semibold text-gray-900 dark:text-gray-50 mb-2">
          <CheckCircle2 className="w-7 h-7 text-violet-600" />
          Personalização e Confirmação
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          Escolha a cor e revise os dados
        </p>
      </div>

      {/* Preview Card*/}
      <div className="mb-6">
        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-50 mb-3 flex items-center gap-2">
          <Palette className="w-5 h-5" />
          Preview da Organização
        </h3>
        
        <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl overflow-hidden shadow-sm">
          {/* Banner colorido */}
          <div 
            className="h-32 relative transition-colors duration-300"
            style={{ backgroundColor: selectedColor }}
          >
            <div className="absolute top-4 right-4">
              <div className="w-2 h-2 bg-white/30 rounded-full"></div>
            </div>
          </div>
          
          {/* Conteúdo centralizado */}
          <div className="px-4 sm:px-6 pb-6 flex flex-col items-center text-center">
            {/* Avatar com iniciais - centralizado */}
            <div className="relative -mt-12 mb-4">
              <div 
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center text-white ${textSizeClass} font-bold shadow-lg border-4 border-white dark:border-slate-800 transition-colors duration-300`}
                style={{ backgroundColor: selectedColor }}
                role="img"
                aria-label={`Avatar da organização ${formData.name || 'sem nome'}`}
              >
                {initials}
              </div>
            </div>
            
            {/* Nome e tipo centralizados - MOBILE OPTIMIZED */}
            <h2 
              className="text-lg sm:text-2xl font-semibold text-gray-900 dark:text-gray-50 mb-1 w-full overflow-hidden"
              title={formData.name || 'Nome da Organização'}
            >
              <span className="block break-words hyphens-auto line-clamp-2 px-1">
                {formData.name || 'Nome da Organização'}
              </span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm px-2">
              {getOrganizationTypeLabel(formData.organization_type_name)}
            </p>
          </div>
        </div>
      </div>

      {/* Seletor de Cores - MINIMALISTA */}
      <div className="mb-6">
        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-50 mb-2">
          Cor da Organização
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          Cor selecionada: <span className="font-medium text-gray-900 dark:text-gray-50">{colorName}</span>
        </p>
        
        <div className="flex flex-wrap gap-2">
          {PRESET_COLORS.map((color) => (
            <button
              key={color.hex}
              type="button"
              onClick={() => updateField('organization_color', color.hex)}
              className={`w-10 h-10 rounded-lg transition-all hover:scale-110 ${
                selectedColor === color.hex
                  ? 'ring-2 ring-offset-2 ring-violet-600 dark:ring-offset-slate-900'
                  : 'hover:ring-2 hover:ring-gray-300 dark:hover:ring-gray-600 hover:ring-offset-2 dark:hover:ring-offset-slate-900'
              }`}
              style={{ backgroundColor: color.hex }}
              title={color.name}
              aria-label={`Selecionar cor ${color.name}`}
            />
          ))}
        </div>
      </div>

      {/* Resumo dos dados - COM TRUNCAMENTO E TOOLTIP */}
      <div className="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-4">
        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-50 mb-3 flex items-center gap-2">
          <NotebookPen className="w-5 h-5" />
          Resumo da Organização
        </h3>
        <div className="space-y-2 text-sm">
          {/* Nome - COM QUEBRA DE LINHA */}
          <div className="break-words">
            <strong className="text-gray-900 dark:text-gray-50">Nome:</strong>{' '}
            <span 
              className="text-gray-700 dark:text-gray-300 break-all"
              title={formData.name || 'Não informado'}
            >
              {formData.name || 'Não informado'}
            </span>
          </div>
          
          {/* Tipo */}
          <div>
            <strong className="text-gray-900 dark:text-gray-50">Tipo:</strong>{' '}
            <span className="text-gray-700 dark:text-gray-300">
              {getOrganizationTypeLabel(formData.organization_type_name)}
            </span>
          </div>
          
          {/* Email - COM QUEBRA DE LINHA */}
          <div className="break-words">
            <strong className="text-gray-900 dark:text-gray-50">Email:</strong>{' '}
            <span 
              className="text-gray-700 dark:text-gray-300 break-all"
              title={formData.organization_email || 'Não informado'}
            >
              {formData.organization_email || 'Não informado'}
            </span>
          </div>
          
          {/* Descrição - COM QUEBRA DE LINHA */}
          <div className="break-words">
            <strong className="text-gray-900 dark:text-gray-50">Descrição:</strong>{' '}
            <span 
              className="text-gray-700 dark:text-gray-300 block mt-1 break-words"
            >
              {formData.description || 'Não informada'}
            </span>
          </div>
          
          {/* Endereço - COM QUEBRA DE LINHA */}
          <div className="break-words">
            <strong className="text-gray-900 dark:text-gray-50">Endereço:</strong>{' '}
            <span 
              className="text-gray-700 dark:text-gray-300"
            >
              {formatAddress()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}