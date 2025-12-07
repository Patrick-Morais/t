'use client'

import { useState, useRef, useEffect } from 'react'
import { X, User, Upload, Trash2 } from 'lucide-react'
import Image from 'next/image'
import { updateProfile, UserData } from '@/services/profileService'
import { updateProfileSchema, type UpdateProfileErrors } from '@/lib/validations/profile'
import { z } from 'zod'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

interface EditProfileModalProps {
  isOpen: boolean
  onClose: () => void
  userData?: UserData | null
  onSave: (newData: UserData) => void
}

export default function EditProfileModal({ 
  isOpen, 
  onClose, 
  userData,
  onSave 
}: EditProfileModalProps) {
  const [formData, setFormData] = useState<UserData>()
  const [avatarPreview, setAvatarPreview] = useState<string | null>(userData?.profile.profile_picture || null)
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [removeAvatar, setRemoveAvatar] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<UpdateProfileErrors>({})
  const [showCancelDialog, setShowCancelDialog] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setFormData(userData || undefined)

      setAvatarPreview(userData?.profile.profile_picture || null)
      setAvatarFile(null)
      setRemoveAvatar(false)
      setErrors({})
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }, [isOpen, userData])

  // Verificar se houve alterações
  const hasChanges =
    formData?.profile.first_name !== userData?.profile.first_name ||
    formData?.profile.last_name !== userData?.profile.last_name ||
    formData?.profile.phone !== userData?.profile.phone ||
    avatarFile !== null ||
    removeAvatar

  const handleClose = () => {
    if (hasChanges) {
      setShowCancelDialog(true)
    } else {
      onClose()
    }
  }

  const confirmClose = () => {
    setShowCancelDialog(false)
    onClose()
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    const fieldName = name as keyof UpdateProfileErrors
    
    // Formatar telefone
    if (name === 'phone') {
      const numbers = value.replace(/\D/g, '')
      let formatted = numbers
      
      if (numbers.length <= 11) {
        if (numbers.length <= 2) {
          formatted = numbers
        } else if (numbers.length <= 6) {
          formatted = `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`
        } else if (numbers.length <= 10) {
          formatted = `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`
        } else {
          formatted = `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`
        }
      }
      
      setFormData(prev => prev ? { 
        ...prev, 
        profile: { 
          ...prev.profile, 
          phone: formatted 
        } 
      } : undefined)
    } else {
      setFormData(prev => prev ? { 
        ...prev, 
        profile: { 
          ...prev.profile, 
          [name === 'firstName' ? 'first_name' : name === 'lastName' ? 'last_name' : name]: value 
        } 
      } : undefined)
    }

    // Limpar erro do campo
    if (errors[fieldName]) {
      setErrors(prev => ({
        ...prev,
        [fieldName]: undefined
      }))
    }

    // Validação em tempo real
    if (value) {
      try {
        updateProfileSchema.pick({ [fieldName]: true }).parse({ [fieldName]: value })
      } catch (error: any) {
        if (error.errors?.[0]) {
          setErrors(prev => ({
            ...prev,
            [fieldName]: error.errors[0].message
          }))
        }
      }
    }
  }

  const handleAvatarClick = () => {
    fileInputRef.current?.click()
  }

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validação
      if (file.size > 5 * 1024 * 1024) {
        alert('Imagem muito grande! Máximo 5MB')
        return
      }

      if (!file.type.startsWith('image/')) {
        alert('Apenas imagens são permitidas!')
        return
      }

      // Salvar arquivo para upload
      setAvatarFile(file)
      setRemoveAvatar(false)

      // Preview local
      const reader = new FileReader()
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveAvatar = () => {
    setAvatarPreview(null)
    setAvatarFile(null)
    setRemoveAvatar(true)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Reset errors
    setErrors({})

    // Validar dados do formulário
    try {
      const dataToValidate = {
        firstName: formData?.profile.first_name,
        lastName: formData?.profile.last_name,
        phone: formData?.profile.phone,
      }

      updateProfileSchema.parse(dataToValidate)

      if (!formData) {
        throw new Error('Form data is required')
      }

      setIsLoading(true)

      // Aqui você enviaria avatarFile para o backend se necessário
      // const formDataToSend = new FormData()
      // formDataToSend.append('firstName', formData.firstName!)
      // if (avatarFile) formDataToSend.append('avatar', avatarFile)
      // if (removeAvatar) formDataToSend.append('removeAvatar', 'true')

      const userData = await updateProfile(formData)
      
      // Atualizar com avatar preview
      const updatedData = {
        ...userData,
        userAvatar: removeAvatar ? null : (avatarPreview || userData.profile.profile_picture)
      }

      onSave(updatedData)
      alert('Perfil atualizado com sucesso!')
      onClose()

    } catch (error) {
      if (error instanceof z.ZodError) {
        // Tratar erros de validação
        const fieldErrors: UpdateProfileErrors = {}
        error.issues.forEach(err => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as keyof UpdateProfileErrors] = err.message
          }
        })
        setErrors(fieldErrors)
      } else {
        console.error('Erro ao atualizar perfil:', error)
        alert('Erro ao atualizar perfil. Tente novamente.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-0 sm:p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 rounded-none sm:rounded-xl shadow-2xl w-full sm:max-w-2xl h-full sm:h-auto overflow-hidden flex flex-col sm:max-h-[90vh]">
          {/* Header */}
          <div className="flex-shrink-0 bg-white dark:bg-slate-900 flex items-center justify-between p-4 border-b border-gray-200 dark:border-slate-700">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Editar Perfil
            </h2>
            <button
              onClick={handleClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-slate-800 hover:bg-red-500 hover:text-white dark:hover:bg-slate-600 transition-colors"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
            <div className="p-6">
              {/* Avatar Upload */}
              <div className="text-center mb-6">
                <div className="relative inline-block">
                  <div 
                    onClick={handleAvatarClick}
                    className="relative w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity group"
                  >
                    {avatarPreview ? (
                      <Image
                        src={avatarPreview}
                        alt="Avatar"
                        width={96}
                        height={96}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-15 h-15 text-white" />
                    )}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Upload className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Botão remover foto */}
                  {avatarPreview && (
                    <button
                      type="button"
                      onClick={handleRemoveAvatar}
                      className="absolute -bottom-1 -right-1 w-8 h-8 flex items-center justify-center rounded-full bg-red-500 hover:bg-red-600 text-white shadow-lg transition-colors"
                      title="Remover foto"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={handleAvatarClick}
                  className="text-sm text-purple-600 dark:text-purple-400 hover:underline mt-3 block mx-auto"
                >
                  {avatarPreview ? 'Alterar foto de perfil' : 'Adicionar foto de perfil'}
                </button>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  PNG, JPG até 5MB
                </p>
              </div>

              {/* Form Fields */}
              <div className="space-y-4">
                {/* Nome e Sobrenome */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                      Nome
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData?.profile.first_name || ''}
                      onChange={handleChange}
                      placeholder="João"
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.firstName 
                          ? 'border-red-500 focus:ring-red-500' 
                          : 'border-gray-200 dark:border-slate-700 focus:ring-purple-600'
                      } bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2`}
                      required
                    />
                    {errors.firstName && (
                      <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.firstName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                      Sobrenome
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData?.profile.last_name || ''}
                      onChange={handleChange}
                      placeholder="da Silva"
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.lastName 
                          ? 'border-red-500 focus:ring-red-500' 
                          : 'border-gray-200 dark:border-slate-700 focus:ring-purple-600'
                      } bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2`}
                      required
                    />
                    {errors.lastName && (
                      <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                {/* Email - BLOQUEADO */}
                <div>
                  <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                    E-mail
                  </label>
                  <input
                    type="email"
                    name="userEmail"
                    value={formData?.email || ''}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-700 bg-gray-100 dark:bg-slate-800/50 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                    disabled
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    O e-mail não pode ser alterado
                  </p>
                </div>

                {/* Telefone e Data de Nascimento */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData?.profile.phone || ''}
                      onChange={handleChange}
                      placeholder="(00) 00000-0000"
                      maxLength={15}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.phone 
                          ? 'border-red-500 focus:ring-red-500' 
                          : 'border-gray-200 dark:border-slate-700 focus:ring-purple-600'
                      } bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-600 dark:text-red-400 mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                      Data de Nascimento
                    </label>
                    <input
                      type="date"
                      name="birthDate"
                      value={formData?.birth_date || ''}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-700 bg-gray-100 dark:bg-slate-800/50 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                      disabled
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Não pode ser alterado
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex-shrink-0 bg-white dark:bg-slate-900 p-4 border-t border-gray-200 dark:border-slate-700">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={isLoading}
                  className="flex-1 px-3 py-3 bg-gray-100 dark:bg-slate-800 text-gray-900 dark:text-white rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isLoading || !hasChanges}
                  className="flex-1 px-3 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Salvando...
                    </>
                  ) : (
                    'Salvar Alterações'
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      )}

      {/* AlertDialog do shadcn/ui */}
      <AlertDialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <AlertDialogContent className="z-[110]">
          <AlertDialogHeader>
            <AlertDialogTitle>Descartar alterações?</AlertDialogTitle>
            <AlertDialogDescription>
              Você tem alterações não salvas. Se continuar, todas as modificações serão perdidas.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Continuar editando</AlertDialogCancel>
            <AlertDialogAction onClick={confirmClose} className="bg-red-600 hover:bg-red-700">
              Descartar alterações
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}