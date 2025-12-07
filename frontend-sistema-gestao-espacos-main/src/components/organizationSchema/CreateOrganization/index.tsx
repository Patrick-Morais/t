'use client';

import { z } from 'zod';
import React, { useState, useEffect } from 'react';
import { toast } from 'sonner'; 
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { postOrganization, getOrganizationTypes } from '@/services/organizationService';
import { organizationSchema, basicInfoSchema, addressSchema } from '@/lib/validations/organization';
import { OrganizationBase, OrganizationType } from '@/types/organization';
import { useRouter } from 'next/navigation';
import ProgressIndicator, { Step } from '@/components/ProgressIndicator';
import BasicInfoStep from './BasicInfoStep';
import AddressStep from './AddressStep';
import ConfirmationStep from './ConfirmationStep';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const organizationSteps: Step[] = [
  { number: 1, label: 'Informações Básicas' },
  { number: 2, label: 'Endereço' },
  { number: 3, label: 'Confirmação' },
];

export default function CreateOrganization() {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showExitDialog, setShowExitDialog] = useState(false); 
  const [organizationTypes, setOrganizationTypes] = useState<OrganizationType[]>([]);
  const router = useRouter();
  
  // Usa OrganizationBase direto (com campos opcionais durante preenchimento)
  const [formData, setFormData] = useState<Partial<OrganizationBase>>({
    name: '',
    description: '',
    organization_email: '',
    organization_address: {
      zip_code: '',
      street: '',
      number: '',
      complement: '',
      neighborhood: '',
      city: '',
      state: '',
      country: '',
    },
    organization_type_name: undefined, // usuário escolhe
    organization_color: '#8b5cf6', // cor padrão
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  const totalSteps = 3;

  // Busca os tipos ao montar o componente
  useEffect(() => {
    async function loadTypes() {
      try {
        const types = await getOrganizationTypes();
        setOrganizationTypes(types);
      } catch (error) {
        console.error('Erro ao carregar tipos:', error);
      }
    }
    loadTypes();
  }, []);

  const validateStep = (step: number): boolean => {
    setErrors({});
    try {
      switch (step) {
        case 1:
          basicInfoSchema.parse({
            name: formData.name,
            organization_email: formData.organization_email,
            organization_type_name: formData.organization_type_name,
            description: formData.description,
          });
          return true;

        case 2:
          // Valida apenas o endereço
          if (!formData.organization_address) {
            throw new Error('Endereço não preenchido');
          }
          addressSchema.parse(formData.organization_address);
          return true;

        case 3:
          return true;

        default:
          return false;
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.issues.forEach((err) => {
          if (step === 2) {
            // Erros do endereço
            const fieldName = err.path[0];
            newErrors[`organization_address.${String(fieldName)}`] = err.message;
          } else {
            // Erros dos outros campos
            const path = err.path.join('.');
            newErrors[path] = err.message;
          }
        });
        setErrors(newErrors);
      }
      return false;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setErrors({});
      setCurrentStep(currentStep - 1);
    }
  };

  const updateField = (path: string, value: any) => {
    // Detecta se é campo de endereço
    if (path.startsWith('organization_address.')) {
      const field = path.replace('organization_address.', '');
      setFormData(prev => ({
        ...prev,
        organization_address: { ...prev.organization_address!, [field]: value }
      }));
    } else {
      // Campo normal (name, email, etc)
      setFormData(prev => ({ ...prev, [path]: value }));
    }
    
    // Remove erro se existir
    if (errors[path]) {
      setErrors(prev => {
        const { [path]: _, ...rest } = prev;
        return rest;
      });
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setErrors({});
      
      // Valida todos os dados antes de enviar
      organizationSchema.parse(formData);

      // TypeScript garante que tem todos os campos obrigatórios
      const dataToSend = formData as OrganizationBase;

      // Chama a API
      const created = await postOrganization(dataToSend);

      // Toast de sucesso com Sonner
      toast.success('Organização criada!', {
        description: `${created.name} foi criada com sucesso.`,
        duration: 2000,
      });

      // Opcional: redirecionar após 3s
      setTimeout(() => {
        router.push('/home/organization' + `/${created.id}`);
      }, 2000);

    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.issues.forEach((err) => {
          const path = err.path.join('.');
          newErrors[path] = err.message;
        });
        setErrors(newErrors);
        
        // Volta para o step com erro
        const hasAddressError = Object.keys(newErrors).some(key => 
          key.startsWith('organization_address')
        );
        setCurrentStep(hasAddressError ? 2 : 1);
        
        // Toast de erro de validação
        toast.error('Erro de validação', {
          description: 'Por favor, corrija os erros no formulário.',
        });

      } else {
        console.error('Erro ao criar organização:', error);
             
        // Toast de erro genérico
        toast.error('Erro ao criar organização', {
          description: 'Ocorreu um erro inesperado. Tente novamente.',
        });
      }

    } finally {
      setLoading(false);
    }
  };

    const hasFormData = () => {
    return !!(
      formData.name ||
      formData.description ||
      formData.organization_email ||
      formData.organization_type_name ||
      formData.organization_address?.zip_code ||
      formData.organization_address?.street ||
      formData.organization_address?.number ||
      formData.organization_address?.complement ||
      formData.organization_address?.neighborhood ||
      formData.organization_address?.city ||
      formData.organization_address?.state
    );
  };

  // Handler do botão voltar
  const handleBackButton = () => {
    if (hasFormData()) {
      setShowExitDialog(true);
    } else {
      router.push('/home'); 
    }
  };

  // Confirmar saída
  const confirmExit = () => {
    setShowExitDialog(false);
    router.push('/home'); 
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 p-6">
      <main className="max-w-4xl mx-auto p-1 sm:p-6 lg:p-15 pt-14 sm:pt-24 lg:pt-16">
        <button 
          onClick={handleBackButton}
          className="inline-flex items-center gap-2 text-violet-600 dark:text-violet-400 font-medium mb-4 hover:text-violet-700 dark:hover:text-violet-300 transition-colors border border-gray-300 dark:border-slate-600 rounded-lg px-4 py-2 hover:border-violet-600 dark:hover:border-violet-500"       
        >
          <ChevronLeft className="w-5 h-5" />
          Voltar para Organizações
        </button>

        <ProgressIndicator 
          currentStep={currentStep} 
          totalSteps={totalSteps}
          steps={organizationSteps}
          title="Criar Nova Organização"
        />

        <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl p-6 shadow-sm">
          <div className="min-h-[500px] flex flex-col">
            {currentStep === 1 && (
              <BasicInfoStep
                formData={formData}
                errors={errors}
                updateField={updateField}
                organizationTypes={organizationTypes}
              />
            )}

            {currentStep === 2 && (
              <AddressStep
                formData={formData}
                errors={errors}
                updateField={updateField}
              />
            )}

            {currentStep === 3 && (
              <ConfirmationStep
                formData={formData}
                updateField={updateField}
                organizationTypes={organizationTypes}
              />
            )}

            <div className="flex flex-col-reverse md:flex-row items-stretch md:items-center justify-between gap-3 pt-6 mt-auto border-t border-gray-200 dark:border-slate-700">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentStep === 1 || loading}
                className={`inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-colors ${
                  currentStep === 1
                    ? 'invisible'
                    : 'bg-white dark:bg-slate-800 text-gray-900 dark:text-gray-50 border border-gray-300 dark:border-slate-600 hover:border-violet-600 dark:hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 disabled:opacity-50 disabled:cursor-not-allowed'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
                Anterior
              </button>

              {currentStep < totalSteps ? (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-medium bg-violet-600 hover:bg-violet-700 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Próximo
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-medium bg-violet-600 hover:bg-violet-700 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Criando...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      Criar Organização
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Diálogo de confirmação de saída */}
                {/* Dialog de confirmação */}
        <AlertDialog open={showExitDialog} onOpenChange={setShowExitDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Deseja sair sem salvar?</AlertDialogTitle>
              <AlertDialogDescription>
                Você possui alterações não salvas. Se sair agora, todos os dados preenchidos serão perdidos e não poderão ser recuperados.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Continuar editando</AlertDialogCancel>
              <AlertDialogAction 
                onClick={confirmExit}
                className="bg-red-600 hover:bg-red-700"
              >
                Sair sem salvar
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </main>
    </div>
  );
}