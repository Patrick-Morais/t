'use client'

import { useState } from 'react'
import { X, Eye, EyeOff, Shield, Check, AlertTriangle, Trash2 } from 'lucide-react'
import { UserData } from '@/services/profileService'

interface SecurityModalProps {
  isOpen: boolean
  onClose: () => void
  userData: UserData | null
}

export default function SecurityModal({ isOpen, onClose, userData }: SecurityModalProps) {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  })
  const [isLoading, setIsLoading] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [deleteConfirmText, setDeleteConfirmText] = useState('')

  if (!isOpen) return null

  // Validação de requisitos da senha
  const passwordRequirements = {
    minLength: formData.newPassword.length >= 8,
    hasUpperCase: /[A-Z]/.test(formData.newPassword),
    hasLowerCase: /[a-z]/.test(formData.newPassword),
    hasNumber: /[0-9]/.test(formData.newPassword),
    hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(formData.newPassword)
  }

  const allRequirementsMet = Object.values(passwordRequirements).every(req => req)
  const passwordsMatch = formData.newPassword === formData.confirmPassword && formData.confirmPassword !== ''

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const togglePasswordVisibility = (field: 'current' | 'new' | 'confirm') => {
    setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }))
  }

  const handleSubmit = async () => {
    if (!allRequirementsMet) {
      alert('A senha não atende todos os requisitos!')
      return
    }

    if (!passwordsMatch) {
      alert('As senhas não coincidem!')
      return
    }

    setIsLoading(true)

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      alert('Senha alterada com sucesso!')
      setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' })
      onClose()
    } catch (error) {
      console.error('Erro ao alterar senha:', error)
      alert('Erro ao alterar senha. Verifique sua senha atual.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteAccount = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      alert('Conta excluída com sucesso!')
      // Aqui você faria o logout e redirecionamento
      onClose()
    } catch (error) {
      console.error('Erro ao excluir conta:', error)
      alert('Erro ao excluir conta. Tente novamente.')
    } finally {
      setIsLoading(false)
      setShowDeleteConfirm(false)
      setDeleteConfirmText('')
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-0 sm:p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-none sm:rounded-xl shadow-2xl w-full sm:max-w-md h-full sm:h-auto sm:max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex-shrink-0 flex items-center justify-between p-4 border-b border-gray-200 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-100 dark:bg-green-950/30 flex items-center justify-center">
              <Shield className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Segurança
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-slate-800 hover:bg-red-500 hover:text-white dark:hover:bg-slate-600 transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body - com scroll */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Info Card */}
          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-800 dark:text-blue-300 mb-3">
              Sua conta está protegida. Altere sua senha regularmente para manter a segurança.
            </p>
            <p className="text-sm text-blue-700 dark:text-blue-400 font-medium">
              A nova senha deve conter:
            </p>
            <ul className="text-xs text-blue-700 dark:text-blue-400 mt-2 space-y-1 ml-4">
              <li>• Mínimo de 8 caracteres</li>
              <li>• Letras maiúsculas e minúsculas</li>
              <li>• Pelo menos um número</li>
              <li>• Pelo menos um caractere especial (!@#$%^&*)</li>
            </ul>
          </div>

          <div className="space-y-4">
            {/* Senha Atual */}
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                Senha Atual
              </label>
              <div className="relative">
                <input
                  type={showPasswords.current ? 'text' : 'password'}
                  name="currentPassword"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  placeholder="Digite sua senha atual"
                  className="w-full px-4 py-3 pr-12 rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
                  required
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility('current')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  {showPasswords.current ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Nova Senha */}
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                Nova Senha
              </label>
              <div className="relative">
                <input
                  type={showPasswords.new ? 'text' : 'password'}
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  placeholder="Digite a nova senha"
                  className="w-full px-4 py-3 pr-12 rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
                  required
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility('new')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  {showPasswords.new ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Confirmar Senha */}
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-2">
                Confirmar Nova Senha
              </label>
              <div className="relative">
                <input
                  type={showPasswords.confirm ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirme a nova senha"
                  className="w-full px-4 py-3 pr-12 rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
                  required
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility('confirm')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  {showPasswords.confirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Requisitos da Senha */}
          {formData.newPassword && (
            <div className="mt-4 bg-gray-50 dark:bg-slate-800 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                Requisitos da senha:
              </p>
              <div className="space-y-2 text-xs">
                <RequirementItem met={passwordRequirements.minLength}>
                  Mínimo de 8 caracteres
                </RequirementItem>
                <RequirementItem met={passwordRequirements.hasUpperCase}>
                  Pelo menos uma letra maiúscula
                </RequirementItem>
                <RequirementItem met={passwordRequirements.hasLowerCase}>
                  Pelo menos uma letra minúscula
                </RequirementItem>
                <RequirementItem met={passwordRequirements.hasNumber}>
                  Pelo menos um número
                </RequirementItem>
                <RequirementItem met={passwordRequirements.hasSpecial}>
                  Pelo menos um caractere especial (!@#$%^&*)
                </RequirementItem>
                {formData.confirmPassword && (
                  <RequirementItem met={passwordsMatch}>
                    As senhas coincidem
                  </RequirementItem>
                )}
              </div>
            </div>
          )}

          {/* Zona de Perigo - Exclusão de Conta */}
          <div className="mt-8 pt-8 border-t-2 border-gray-200 dark:border-slate-700">
            <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <div className="flex items-start gap-3 mb-3">
                <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-red-900 dark:text-red-300 mb-1">
                    Zona de Perigo
                  </h3>
                  <p className="text-xs text-red-800 dark:text-red-400">
                    Esta ação é permanente e não pode ser desfeita. Todos os seus dados serão excluídos permanentemente.
                  </p>
                </div>
              </div>
              
              {!showDeleteConfirm ? (
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(true)}
                  className="w-full mt-3 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Excluir Conta
                </button>
              ) : (
                <div className="mt-3 space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-red-900 dark:text-red-300 mb-2">
                      Digite "EXCLUIR MINHA CONTA" para confirmar:
                    </label>
                    <input
                      type="text"
                      value={deleteConfirmText}
                      onChange={(e) => setDeleteConfirmText(e.target.value)}
                      placeholder="EXCLUIR MINHA CONTA"
                      className="w-full px-3 py-2 rounded-lg border border-red-300 dark:border-red-700 bg-white dark:bg-slate-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowDeleteConfirm(false)
                        setDeleteConfirmText('')
                      }}
                      disabled={isLoading}
                      className="flex-1 px-4 py-2 bg-gray-100 dark:bg-slate-800 text-gray-900 dark:text-white rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      onClick={handleDeleteAccount}
                      disabled={deleteConfirmText !== 'EXCLUIR MINHA CONTA' || isLoading}
                      className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Excluindo...
                        </>
                      ) : (
                        <>
                          <Trash2 className="w-4 h-4" />
                          Confirmar Exclusão
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer - fixo */}
        <div className="flex-shrink-0 p-4 border-t border-gray-200 dark:border-slate-700">
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 px-4 py-3 bg-gray-100 dark:bg-slate-800 text-gray-900 dark:text-white rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isLoading || !allRequirementsMet || !passwordsMatch}
              className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Alterando...
                </>
              ) : (
                'Alterar Senha'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Componente auxiliar para mostrar requisitos
function RequirementItem({ met, children }: { met: boolean; children: React.ReactNode }) {
  return (
    <div className={`flex items-center gap-2 ${met ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'}`}>
      {met ? (
        <Check className="w-4 h-4 flex-shrink-0" />
      ) : (
        <div className="w-4 h-4 flex-shrink-0 flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-current" />
        </div>
      )}
      <span>{children}</span>
    </div>
  )
}