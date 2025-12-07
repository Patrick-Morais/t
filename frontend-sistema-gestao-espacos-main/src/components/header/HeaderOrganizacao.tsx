'use client'

import { useState } from 'react'
import { Bell, User } from 'lucide-react'
import Logo from '@/components/Logo'
import Overlay from '@/components/ui/Overlay'
import NotificationPanel from '@/components/notifications/NotificationPanel'
import ProfilePanel from '@/components/profile/ProfilePanel'
import { UserData } from '@/services/profileService'
import{ Notification } from '@/components/notifications/NotificationPanel'

interface HeaderProps {
  userData: UserData | null
  notifications?: Notification[]
}

export default function Header({ userData, notifications = [] }: HeaderProps) {
  // Estados locais - APENAS para controlar visibilidade dos painéis
  const [isNotificationOpen, setIsNotificationOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  // Verifica notificações não lidas (badge vermelho)
  const hasUnreadNotifications = notifications.some(n => n.unread)
  const unreadCount = notifications.filter(n => n.unread).length

  // ============================================
  // HANDLERS - Apenas para visibilidade
  // ============================================
  const toggleNotifications = () => {
    setIsNotificationOpen(!isNotificationOpen)
    setIsProfileOpen(false) // Fecha perfil se estiver aberto
  }

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen)
    setIsNotificationOpen(false) // Fecha notificações se estiver aberto
  }

  const closeAllPanels = () => {
    setIsNotificationOpen(false)
    setIsProfileOpen(false)
  }

  // ============================================
  // RENDER
  // ============================================

  return (
    <>
      {/* Header fixo no topo */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-700 z-50">
        <nav className="w-full px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center">
            <Logo />
          </div>

          {/* Actions - Notificações e Perfil */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Botão de Notificações */}
            <button
              onClick={toggleNotifications}
              className={`
                relative w-10 h-10 rounded-lg border transition-all duration-200 
                flex items-center justify-center hover:scale-105 active:scale-95
                cursor-pointer
                ${isNotificationOpen
                  ? 'bg-purple-600 text-white border-purple-600 shadow-lg' 
                  : 'border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:border-purple-600 hover:text-purple-600 dark:hover:border-purple-500 dark:hover:text-purple-500'
                }
              `}
              aria-label={`Notificações${unreadCount > 0 ? ` (${unreadCount} não lidas)` : ''}`}
              title="Notificações"
            >
              <Bell className="w-5 h-5" />
              
              {/* Badge de notificações não lidas */}
              {hasUnreadNotifications && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {/* Botão de Perfil */}
            <button
              onClick={toggleProfile}
              className={`
                relative w-10 h-10 rounded-lg border transition-all duration-200 
                flex items-center justify-center hover:scale-105 active:scale-95
                cursor-pointer
                ${isProfileOpen
                  ? 'bg-purple-600 text-white border-purple-600 shadow-lg' 
                  : 'border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:border-purple-600 hover:text-purple-600 dark:hover:border-purple-500 dark:hover:text-purple-500'
                }
              `}
              aria-label="Perfil do usuário"
              title="Meu perfil"
            >
              {userData && userData.profile.profile_picture ? (
                <img 
                  src={userData.profile.profile_picture} 
                  alt={`${userData.profile.first_name ?? ''} ${userData.profile.last_name ?? ''}`}
                  className="w-full h-full rounded-lg object-cover"
                />
              ) : (
                <User className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Overlay escuro quando painéis estão abertos */}
      <Overlay 
        isOpen={isNotificationOpen || isProfileOpen}
        onClose={closeAllPanels}
      />

      {/* Painel de Notificações */}
      {/* Este componente gerencia suas próprias ações internamente */}
      {<NotificationPanel
        isOpen={isNotificationOpen}
        onClose={closeAllPanels}
        notifications={notifications}
      />}

      {/* Painel de Perfil */}
      {/* Este componente gerencia suas próprias ações internamente */}
      <ProfilePanel
        isOpen={isProfileOpen}
        onClose={closeAllPanels}
        userData={userData}
      />
    </>
  )
}