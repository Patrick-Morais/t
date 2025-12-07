"use client";

import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { z } from 'zod';
import { FcGoogle } from 'react-icons/fc';
import { useRouter } from 'next/navigation';
import { register, login } from '@/services/accessService';
import Link from 'next/link';
import { toast } from 'sonner';
import { signupSchema, type SignupFormData, type SignupErrors } from '@/lib/validations/auth';

export default function RegisterForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<SignupErrors>({});
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState<SignupFormData>({
    firstName: '',
    lastName: '',
    email: '',
    birthDate: '',
    phone: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false
  });

  // Phone mask function
  const formatPhone = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    const limited = cleaned.slice(0, 11);
    
    if (limited.length === 0) {
      return '';
    } else if (limited.length <= 2) {
      return `(${limited}`;
    } else if (limited.length <= 6) {
      return `(${limited.slice(0, 2)}) ${limited.slice(2)}`;
    } else if (limited.length <= 10) {
      return `(${limited.slice(0, 2)}) ${limited.slice(2, 6)}-${limited.slice(6)}`;
    } else {
      return `(${limited.slice(0, 2)}) ${limited.slice(2, 7)}-${limited.slice(7)}`;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    const fieldName = name as keyof SignupFormData;
    let newValue: string | boolean = type === 'checkbox' ? checked : value;
    
    if (fieldName === 'phone') {
      newValue = formatPhone(value);
    }
    
    setFormData(prev => ({
      ...prev,
      [fieldName]: newValue
    }));
    
    if (errors[fieldName]) {
      setErrors(prev => ({
        ...prev,
        [fieldName]: undefined
      }));
    }
    
    if (showError) {
      setShowError(false);
    }

    if (newValue && fieldName !== 'acceptTerms') {
      try {
        if (fieldName === 'confirmPassword' || fieldName === 'password') {
          const passwordData = {
            password: fieldName === 'password' ? newValue : formData.password,
            confirmPassword: fieldName === 'confirmPassword' ? newValue : formData.confirmPassword
          };
          signupSchema.pick({ password: true, confirmPassword: true }).parse(passwordData);
        } else {
          signupSchema.pick({ [fieldName]: true }).parse({ [fieldName]: newValue });
        }
      } catch (error: any) {
        if (error.errors?.[0]) {
          setErrors(prev => ({
            ...prev,
            [fieldName]: error.errors[0].message
          }));
        }
      }
    }
  };

  const handleSubmit = async () => {
    setErrors({});
    setShowError(false);
    setErrorMessage(''); 

    try {
      const validatedData = signupSchema.parse(formData);
      setIsLoading(true);

      const cleanPhone = validatedData.phone 
        ? validatedData.phone.replace(/\D/g, '') 
        : '';

      await register(
        validatedData.firstName,
        validatedData.lastName,
        validatedData.email,
        validatedData.birthDate,
        cleanPhone,
        validatedData.password
      );
      
      await login(validatedData.email, validatedData.password); 


      router.push('/organizacao');

    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: SignupErrors = {};
        error.issues.forEach(err => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as keyof SignupFormData] = err.message;
          }
        });
        setErrors(fieldErrors);
      } else {
        setErrorMessage(error instanceof Error ? error.message : 'Erro ao criar conta. Tente novamente.');
        setShowError(true);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialSignup = () => {
    toast("Cadastro com Google em desenvolvimento!", {
      description: "Em breve você poderá fazer cadastro com sua conta do Google.",
      action: {
        label: "Fechar",
        onClick: () => console.log("Fechar"),
      },
    });
  };

  const getPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/(?=.*[a-z])/.test(password)) strength++;
    if (/(?=.*[A-Z])/.test(password)) strength++;
    if (/(?=.*\d)/.test(password)) strength++;
    if (/(?=.*[!@#$%^&*])/.test(password)) strength++;
    return strength;
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const strengthColors = ['bg-red-500', 'bg-red-400', 'bg-yellow-500', 'bg-yellow-400', 'bg-green-500'];
  const strengthLabels = ['Muito fraca', 'Fraca', 'Regular', 'Boa', 'Muito forte'];

  return (
    <div className="w-full max-w-md">
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 dark:text-white mb-2">
            Criar conta
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Junte-se à OptimumSpace hoje mesmo
          </p>
        </div>

        {/* Error Alert */}
        {showError && (
          <Alert className="mb-6 border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20">
            <AlertDescription className="text-red-700 dark:text-red-400">
              {errorMessage || 'Erro ao criar conta. Tente novamente mais tarde.'}
            </AlertDescription>
          </Alert>
        )}

        {/* Signup Form */}
        <div className="space-y-5">
          {/* Name Fields Row */}
          <div className="grid grid-cols-1 gap-4">
            {/* First Name */}
            <div className="space-y-2">
              <Label htmlFor="firstName" className="text-sm font-medium text-gray-900 dark:text-white">
                Primeiro nome
              </Label>
              <Input
                id="firstName"
                name="firstName"
                type="text"
                value={formData.firstName}
                onChange={handleInputChange}
                placeholder="João"
                autoComplete="given-name"
                className={`h-11 ${errors.firstName ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
              />
              {errors.firstName && (
                <p className="text-xs text-red-600 dark:text-red-400">{errors.firstName}</p>
              )}
            </div>

            {/* Last Name */}
            <div className="space-y-2">
              <Label htmlFor="lastName" className="text-sm font-medium text-gray-900 dark:text-white">
                Sobrenome
              </Label>
              <Input
                id="lastName"
                name="lastName"
                type="text"
                value={formData.lastName}
                onChange={handleInputChange}
                placeholder="Silva"
                autoComplete="family-name"
                className={`h-11 ${errors.lastName ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
              />
              {errors.lastName && (
                <p className="text-xs text-red-600 dark:text-red-400">{errors.lastName}</p>
              )}
            </div>
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-gray-900 dark:text-white">
              E-mail
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="joao@exemplo.com"
              autoComplete="email"
              className={`h-11 ${errors.email ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
            />
            {errors.email && (
              <p className="text-xs text-red-600 dark:text-red-400">{errors.email}</p>
            )}
          </div>

          {/* Birth Date and Phone Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Birth Date */}
            <div className="space-y-2">
              <Label htmlFor="birthDate" className="text-sm font-medium text-gray-900 dark:text-white">
                Data nascimento
              </Label>
              <Input
                id="birthDate"
                name="birthDate"
                type="date"
                value={formData.birthDate}
                onChange={handleInputChange}
                autoComplete="bday"
                className={`h-11 ${errors.birthDate ? 'border-red-500 focus-visible:ring-red-500' : ''} cursor-pointer`}
              />
              {errors.birthDate && (
                <p className="text-xs text-red-600 dark:text-red-400">{errors.birthDate}</p>
              )} 
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-medium text-gray-900 dark:text-white">
                Telefone
              </Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="(11) 99999-9999"
                autoComplete="tel"
                maxLength={15}
                className={`h-11 ${errors.phone ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
              />
              {errors.phone && (
                <p className="text-xs text-red-600 dark:text-red-400">{errors.phone}</p>
              )}
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium text-gray-900 dark:text-white">
              Senha
            </Label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Digite uma senha forte"
                autoComplete="new-password"
                className={`h-11 pr-12 ${errors.password ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            
            {/* Password Strength Indicator */}
            {formData.password && (
              <div className="space-y-1">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full ${
                        i < passwordStrength ? strengthColors[passwordStrength - 1] : 'bg-gray-200 dark:bg-gray-700'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Força da senha: {strengthLabels[passwordStrength - 1] || 'Muito fraca'}
                </p>
              </div>
            )}
            
            {errors.password && (
              <p className="text-xs text-red-600 dark:text-red-400">{errors.password}</p>
            )}
          </div>

          {/* Confirm Password Field */}
          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-900 dark:text-white">
              Confirmar senha
            </Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Digite a senha novamente"
                autoComplete="new-password"
                className={`h-11 pr-12 ${errors.confirmPassword ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors cursor-pointer"
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-xs text-red-600 dark:text-red-400">{errors.confirmPassword}</p>
            )}
          </div>

          {/* Terms Acceptance */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <Checkbox
                id="acceptTerms"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onCheckedChange={(checked) => 
                  setFormData(prev => ({ ...prev, acceptTerms: !!checked }))
                }
                className={'h-5 w-5' + (errors.acceptTerms ? ' border-red-500' : '') + ' cursor-pointer'}
              />
              <div className="space-y-1">
                <Label 
                  htmlFor="acceptTerms" 
                  className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 cursor-pointer leading-relaxed block"
                >
                  Aceito os{' '}
                  <Link 
                    href="/terms"
                    className="text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300 font-medium underline decoration-1">
                    Termos de Uso
                  </Link>
                  {' '}e a{' '}
                  <Link 
                    href="/privacy"
                    className="text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300 font-medium underline decoration-1">
                    Política de Privacidade
                  </Link>
                </Label>
                {errors.acceptTerms && (
                  <p className="text-xs text-red-600 dark:text-red-400">{errors.acceptTerms}</p>
                )}
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={isLoading}
            className="w-full h-12 bg-violet-600 hover:bg-violet-700 dark:bg-violet-600 dark:hover:bg-violet-700 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Criando conta...
              </div>
            ) : (
              'Criar conta'
            )}
          </Button>
        </div>

        {/* Social Signup */}
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-slate-700">
          <p className="text-center text-sm text-gray-600 dark:text-gray-400 mb-4">
            ou cadastre-se com
          </p>
          <div className="grid">
            <Button
              type="button"
              variant="outline"
              onClick={handleSocialSignup}
              className="h-11 font-medium cursor-pointer"
            >
              <span className="mr-2"><FcGoogle /></span>
              Google
            </Button>
          </div>
        </div>

        {/* Login Link */}
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-slate-700 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            Já tem uma conta?{' '}
            <Link
              href="/login"
              className="font-medium text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300 transition-colors"
            >
              Fazer login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}