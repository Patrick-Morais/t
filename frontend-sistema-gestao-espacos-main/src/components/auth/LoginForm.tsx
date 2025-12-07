"use client";

import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { FcGoogle } from "react-icons/fc";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { toast } from "sonner";
import { z } from 'zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { login } from '@/services/accessService';
import { loginSchema, type LoginFormData } from '@/lib/validations/auth';

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showError, setShowError] = useState(false);
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
    remember: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));
    
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
    
    if (showError) {
      setShowError(false);
    }

    if (value && name !== 'remember') {
      try {
        loginSchema.pick({ [name]: true }).parse({ [name]: newValue });
      } catch (error) {
        if (error instanceof z.ZodError && error.issues?.[0]) {
          setErrors(prev => ({
            ...prev,
            [name]: error.issues[0].message
          }));
        }
      }
    }
  };

  const handleSubmit = async () => {
    setErrors({});
    setShowError(false);

    try {
      const validatedData = loginSchema.parse(formData);
      setIsLoading(true);
      await login(validatedData.email, validatedData.password);
      router.push('/home');
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.issues.forEach(err => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(fieldErrors);
      } else {
        setShowError(true);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = () => {
    toast("Login com Google em desenvolvimento!", {
      description: "Em breve você poderá fazer login com sua conta do Google.",
      action: {
        label: "Fechar",
        onClick: () => console.log("Fechar"),
      },
    });
  };

  return (
    <div className="w-full max-w-md">
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 dark:text-white mb-2">
            Bem-vindo de volta
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Acesse sua conta OptimumSpace
          </p>
        </div>

        {/* Error Alert */}
        {showError && (
          <Alert className="mb-6 border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20">
            <AlertDescription className="text-red-700 dark:text-red-400">
              Credenciais inválidas. Verifique seu e-mail e senha.
            </AlertDescription>
          </Alert>
        )}

        {/* Login Form */}
        <div className="space-y-6">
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
              placeholder="seu@email.com"
              autoComplete="email"
              className={`h-12 ${errors.email ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
            />
            {errors.email && (
              <p className="text-sm text-red-600 dark:text-red-400">{errors.email}</p>
            )}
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
                placeholder="Digite sua senha"
                autoComplete="current-password"
                className={`h-12 pr-12 ${errors.password ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-sm text-red-600 dark:text-red-400">{errors.password}</p>
            )}
          </div>

          {/* Form Options */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Checkbox
                id="remember"
                name="remember"
                checked={formData.remember}
                onCheckedChange={(checked) => 
                  setFormData(prev => ({ ...prev, remember: Boolean(checked) }))
                }
                className="h-5 w-5 cursor-pointer"
              />
              <Label htmlFor="remember" className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                Lembrar de mim
              </Label>
            </div>
            <Link
              href="/forgot-password"
              className="text-sm font-medium text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300 transition-colors"
            >
              Esqueci minha senha
            </Link>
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
                Entrando...
              </div>
            ) : (
              'Iniciar Sessão'
            )}
          </Button>
        </div>

        {/* Social Login */}
        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-slate-700">
          <p className="text-center text-sm text-gray-600 dark:text-gray-400 mb-4">
            ou continue com
          </p>
          <div className="grid">
            <Button
              type="button"
              variant="outline"
              onClick={handleSocialLogin}
              className="h-11 font-medium cursor-pointer"
            >
              <span className="mr-2"><FcGoogle /></span>
              Google
            </Button>
          </div>
        </div>

        {/* Signup Link */}
        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-slate-700 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            Não tem uma conta?{' '}
            <Link
              href="/register"
              className="font-medium text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300 transition-colors"
            >
              Criar conta gratuita
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}