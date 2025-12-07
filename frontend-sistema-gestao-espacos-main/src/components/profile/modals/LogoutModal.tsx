'use client'

import { X, LogOut } from 'lucide-react'
import { logout }from '@/services/accessService'
import { useRouter } from 'next/navigation'

interface LogoutModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function LogoutModal({ isOpen, onClose}: LogoutModalProps) {
  const router = useRouter();
  if (!isOpen) return null

  const handleConfirm = async () => {
    try {
      await logout()
      router.push('/login')
    } catch (error) {
      console.error("Error logging out:", error)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-slate-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Confirmar Saída
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-slate-800 hover:bg-red-500 dark:hover:bg-slate-600 hover:text-white transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-950/30 flex items-center justify-center mb-4">
              <LogOut className="w-8 h-8 text-red-600 dark:text-red-400" />
            </div>
            <p className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Deseja realmente sair?
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Você será desconectado da sua conta e redirecionado para a página de login.
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-gray-100 dark:bg-slate-800 text-gray-900 dark:text-white rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleConfirm}
              className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              Sair
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/*
 * COMO USAR NO COMPONENTE PAI:
 * 
 * const handleLogout = () => {
 *   // Limpar token
 *   localStorage.removeItem('token')
 *   
 *   // Redirecionar
 *   router.push('/login')
 * }
 * 
 * <LogoutModal
 *   isOpen={isLogoutOpen}
 *   onClose={() => setIsLogoutOpen(false)}
 *   onConfirm={handleLogout}
 * />
 */