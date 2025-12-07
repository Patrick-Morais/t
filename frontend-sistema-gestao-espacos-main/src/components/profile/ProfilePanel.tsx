'use client'

import { useState, useEffect } from 'react'
import { X, User, Settings, Shield, HelpCircle, LogOut, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { UserData } from '@/services/profileService'

// Importa TODOS os modais
import EditProfileModal from '@/components/profile/modals/EditProfileModal'
import SettingsModal from '@/components/profile/modals/SettingsModal'
import SecurityModal from '@/components/profile/modals/SecurityModal'
import HelpModal from '@/components/profile/modals/HelpModal'
import LogoutModal from '@/components/profile/modals/LogoutModal'

// ============================================
// TIPOS
// ============================================

interface ProfilePanelProps {
  isOpen: boolean
  onClose: () => void
  userData: UserData | null
}

// ============================================
// COMPONENTE
// ============================================

export default function ProfilePanel({ isOpen, onClose, userData }: ProfilePanelProps) {

  // ============================================
  // ESTADOS - Controla qual modal está aberto
  // ============================================
  
  // Cada modal tem seu próprio estado (true = aberto, false = fechado)
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [isSecurityOpen, setIsSecurityOpen] = useState(false)
  const [isHelpOpen, setIsHelpOpen] = useState(false)
  const [isLogoutOpen, setIsLogoutOpen] = useState(false)

  // ============================================
  // VALORES CALCULADOS (Fallbacks seguros)
  // ============================================

  const fullName = userData 
    ? `${userData.profile.first_name ?? ''} ${userData.profile.last_name ?? ''}`.trim() || 'Usuário'
    : 'Usuário'

  const userEmail = userData?.email ?? 'email@exemplo.com'
  const userAvatar = userData?.profile.profile_picture ?? null

  // ============================================
  // HANDLERS - Abrem os modais
  // ============================================

  /**
   * Abre modal de Editar Perfil
   * NÃO fecha o ProfilePanel - modal abre por cima
   */
  const handleEditProfile = () => {
    setIsEditProfileOpen(true)
  }

  /**
   * Abre modal de Configurações
   */
  const handleSettings = () => {
    setIsSettingsOpen(true)
  }

  /**
   * Abre modal de Segurança
   */
  const handleSecurity = () => {
    setIsSecurityOpen(true)
  }

  /**
   * Abre modal de Ajuda
   */
  const handleHelp = () => {
    setIsHelpOpen(true)
  }

  /**
   * Abre modal de confirmação de Logout
   */
  const handleLogout = () => {
    setIsLogoutOpen(true)
  }

  /**
   * Callback quando perfil é salvo
   */
  const handleSaveProfile = (newData: UserData) => {
    console.log('Perfil atualizado:', newData)
    
    // TODO: Atualizar contexto global ou revalidar cache
    // Exemplo: updateUser(newData)
    
    setIsEditProfileOpen(false) // Fecha o modal
  }

  // ============================================
  // MENU ITEMS - Configuração visual
  // ============================================

  const menuItems = [
    {
      icon: User,
      title: 'Editar Perfil',
      description: 'Atualize suas informações',
      onClick: handleEditProfile,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-950/30',
      hoverBorder: 'hover:border-blue-400 dark:hover:border-blue-500'
    },
    {
      icon: Settings,
      title: 'Configurações',
      description: 'Gerencie preferências',
      onClick: handleSettings,
      color: 'text-gray-600 dark:text-gray-400',
      bgColor: 'bg-gray-50 dark:bg-gray-800',
      hoverBorder: 'hover:border-gray-400 dark:hover:border-gray-500'
    },
    {
      icon: Shield,
      title: 'Segurança',
      description: 'Senha e autenticação',
      onClick: handleSecurity,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-950/30',
      hoverBorder: 'hover:border-green-400 dark:hover:border-green-500'
    },
    {
      icon: HelpCircle,
      title: 'Ajuda e Suporte',
      description: 'Central de ajuda',
      onClick: handleHelp,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-950/30',
      hoverBorder: 'hover:border-purple-400 dark:hover:border-purple-500'
    }
  ]

  // ============================================
  // RENDER
  // ============================================

  return (
    <>
      {/* Painel lateral direito */}
      <aside
        className={`
          fixed top-0 right-0 h-full w-full sm:w-[400px] 
          bg-white dark:bg-slate-900 
          shadow-2xl
          transform transition-transform duration-300 ease-in-out
          flex flex-col
          z-[60]
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
        aria-hidden={!isOpen}
      >
        {/* Header do Painel */}
        <div className="flex-shrink-0 flex items-center justify-between p-4 border-b border-gray-200 dark:border-slate-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Meu Perfil
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-slate-800 hover:bg-red-500 hover:text-white dark:hover:bg-slate-600 transition-colors duration-200"
            aria-label="Fechar perfil"
          >
            <X className="w-5 h-5 cursor-pointer" />
          </button>
        </div>

        {/* Informações do Usuário */}
        <div className="flex-shrink-0 text-center p-6 border-b border-gray-200 dark:border-slate-700">
          {/* Avatar */}
          <div className="w-20 h-20 mx-auto mb-3 rounded-full overflow-hidden bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow-lg">
            {userAvatar ? (
              <Image
                src={userAvatar}
                alt={fullName}
                width={80}
                height={80}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-12 h-12 text-white" />
            )}
          </div>

          {/* Nome */}
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            {fullName}
          </h3>

          {/* Email */}
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {userEmail}
          </p>
        </div>

        {/* Menu de Ações */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {menuItems.map((item, index) => {
            const IconComponent = item.icon
            return (
              <button
                key={index}
                onClick={item.onClick}
                className={`
                  w-full p-3.5 rounded-lg border border-gray-200 dark:border-slate-700
                  bg-white dark:bg-slate-800
                  flex items-center gap-3.5 
                  transition-all duration-200
                  hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer
                  ${item.hoverBorder}
                `}
              >
                {/* Ícone */}
                <div className={`
                  w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0
                  ${item.bgColor}
                `}>
                  <IconComponent className={`w-5 h-5 ${item.color}`} />
                </div>
                
                {/* Texto */}
                <div className="flex-1 text-left">
                  <div className="font-medium text-sm text-gray-900 dark:text-white">
                    {item.title}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">
                    {item.description}
                  </div>
                </div>

                {/* Seta */}
                <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
              </button>
            )
          })}

          {/* Botão de Logout - Separado e destacado */}
          <button
            onClick={handleLogout}
            className="
              w-full p-3.5 rounded-lg border border-red-200 dark:border-red-900
              bg-red-50 dark:bg-red-950/30
              flex items-center gap-3.5 
              transition-all duration-200
              hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98]
              hover:border-red-400 dark:hover:border-red-600
              text-red-600 dark:text-red-400 cursor-pointer
            "
          >
            {/* Ícone */}
            <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-red-100 dark:bg-red-950/50">
              <LogOut className="w-5 h-5" />
            </div>
            
            {/* Texto */}
            <div className="flex-1 text-left">
              <div className="font-medium text-sm">
                Sair da Conta
              </div>
              <div className="text-xs text-red-600/70 dark:text-red-400/70">
                Encerrar sessão
              </div>
            </div>
          </button>
        </div>
      </aside>

      {/* ============================================ */}
      {/* MODAIS - Todos renderizados aqui */}
      {/* ============================================ */}

      {/* Modal de Editar Perfil */}
      <EditProfileModal
        isOpen={isEditProfileOpen}
        onClose={() => setIsEditProfileOpen(false)}
        userData={userData}
        onSave={handleSaveProfile}
      />

      {/* Modal de Configurações */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {/* Modal de Segurança */}
      <SecurityModal
        isOpen={isSecurityOpen}
        onClose={() => setIsSecurityOpen(false)}
        userData={userData}
      />

      {/* Modal de Ajuda */}
      <HelpModal
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
      />

      {/* Modal de Logout (confirmação) */}
      <LogoutModal
        isOpen={isLogoutOpen}
        onClose={() => setIsLogoutOpen(false)}
      />
    </>
  )
}