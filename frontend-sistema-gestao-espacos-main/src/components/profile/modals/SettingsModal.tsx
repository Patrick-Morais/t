'use client'

import { useState, useEffect } from 'react'
import { X, Settings, Moon, Sun, Bell, Calendar } from 'lucide-react'

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const [settings, setSettings] = useState({
    darkMode: false,
    notifications: {
      email: false,
      push: false,
      reservations: false,
      exchanges: false,
      reminders: false
    }
  })

  // Carregar tema do localStorage ao abrir o modal
  useEffect(() => {
    if (isOpen) {
      const savedTheme = localStorage.getItem('theme')
      const isDark = savedTheme === 'dark' || 
                    (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)
      
      setSettings(prev => ({ ...prev, darkMode: isDark }))
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleToggle = (category: 'darkMode' | 'notifications', key?: string) => {
    if (key && category === 'notifications') {
      setSettings(prev => {
        const newNotifications = {
          ...prev.notifications,
          [key]: !prev.notifications[key as keyof typeof prev.notifications]
        }
        
        // TODO: Salvar notificações na API
        console.log('Notificação atualizada:', key, newNotifications[key as keyof typeof newNotifications])
        
        return {
          ...prev,
          notifications: newNotifications
        }
      })
    } else if (!key && category === 'darkMode') {
      setSettings(prev => {
        const newDarkMode = !prev.darkMode
        
        // Aplicar tema imediatamente
        if (newDarkMode) {
          document.documentElement.classList.add('dark')
          localStorage.setItem('theme', 'dark')
        } else {
          document.documentElement.classList.remove('dark')
          localStorage.setItem('theme', 'light')
        }
        
        return {
          ...prev,
          darkMode: newDarkMode
        }
      })
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-0 sm:p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-none sm:rounded-xl shadow-2xl w-full sm:max-w-2xl h-full sm:h-auto overflow-hidden flex flex-col sm:max-h-[90vh]">
        {/* Header */}
        <div className="flex-shrink-0 bg-white dark:bg-slate-900 flex items-center justify-between p-4 border-b border-gray-200 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-slate-800 flex items-center justify-center">
              <Settings className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Configurações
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

        {/* Body */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Aparência */}
            <section>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-slate-700">
                Aparência
              </h3>
              
              <div className="space-y-3">
                <SettingItem
                  icon={settings.darkMode ? Moon : Sun}
                  title="Tema Escuro"
                  description="Ativar modo escuro para reduzir o brilho"
                  isActive={settings.darkMode}
                  onToggle={() => handleToggle('darkMode')}
                />
              </div>
            </section>

            {/* Notificações */}
            <section>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-slate-700">
                Notificações
              </h3>
              
              <div className="space-y-3">
                <SettingItem
                  icon={Bell}
                  title="Notificações por E-mail"
                  description="Receber atualizações por e-mail"
                  isActive={settings.notifications.email}
                  onToggle={() => handleToggle('notifications', 'email')}
                />
                
                <SettingItem
                  icon={Bell}
                  title="Notificações Push"
                  description="Receber notificações no navegador"
                  isActive={settings.notifications.push}
                  onToggle={() => handleToggle('notifications', 'push')}
                />
                
                <SettingItem
                  icon={Calendar}
                  title="Novas Reservas"
                  description="Ser notificado sobre confirmações de reserva"
                  isActive={settings.notifications.reservations}
                  onToggle={() => handleToggle('notifications', 'reservations')}
                />
                
                <SettingItem
                  icon={Calendar}
                  title="Solicitações de Permuta"
                  description="Ser notificado sobre permutas de sala"
                  isActive={settings.notifications.exchanges}
                  onToggle={() => handleToggle('notifications', 'exchanges')}
                />
                
                <SettingItem
                  icon={Bell}
                  title="Lembretes"
                  description="Receber lembretes antes das reservas"
                  isActive={settings.notifications.reminders}
                  onToggle={() => handleToggle('notifications', 'reminders')}
                />
              </div>
            </section>

            {/* Integrações */}
            <section>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-slate-700">
                Integrações
              </h3>
              
              <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1">
                    <svg className="w-6 h-6 flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    <div className="flex-1">
                      <h4 className="font-medium text-blue-900 dark:text-blue-200 mb-1">
                        Google Agenda
                      </h4>
                      <p className="text-sm text-blue-700 dark:text-blue-300">
                        Sincronize suas reservas automaticamente
                      </p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition-colors whitespace-nowrap flex-shrink-0">
                    Conectar
                  </button>
                </div>
              </div>
            </section>

          </div>
        </div>

        {/* Footer para espaçamento */}
        <div className="flex-shrink-0 h-4 bg-gradient-to-t from-white dark:from-slate-900 to-transparent pointer-events-none"></div>
      </div>
    </div>
  )
}

// Componente auxiliar para item de configuração
interface SettingItemProps {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  isActive: boolean
  onToggle: () => void
}

function SettingItem({ icon: Icon, title, description, isActive, onToggle }: SettingItemProps) {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
      <div className="flex items-start gap-3 flex-1">
        <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 mt-0.5">
          <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </div>
        <div className="flex-1">
          <h4 className="font-medium text-gray-900 dark:text-white text-sm">
            {title}
          </h4>
          <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">
            {description}
          </p>
        </div>
      </div>
      
      <button
        onClick={onToggle}
        className={`
          relative w-12 h-6 rounded-full transition-colors flex-shrink-0
          ${isActive ? 'bg-purple-600' : 'bg-gray-300 dark:bg-slate-700'}
        `}
      >
        <div
          className={`
            absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform
            ${isActive ? 'translate-x-6' : 'translate-x-0.5'}
          `}
        />
      </button>
    </div>
  )
}