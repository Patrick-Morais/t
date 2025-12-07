'use client'

import { X, Info, RefreshCw, AlertTriangle } from 'lucide-react'

export interface Notification {
  id: number
  title: string
  message: string
  time: string
  unread: boolean
  type: 'info' | 'exchange' | 'warning'
}

interface NotificationPanelProps {
  isOpen: boolean
  onClose: () => void
  notifications: Notification[]
}

const NotificationTypeConfig = {
  info: {
    icon: Info,
    label: 'Informação',
    bgColor: 'bg-blue-50 dark:bg-blue-950/30',
    textColor: 'text-blue-600 dark:text-blue-400',
    borderColor: 'border-blue-200 dark:border-blue-800'
  },
  exchange: {
    icon: RefreshCw,
    label: 'Permuta',
    bgColor: 'bg-purple-50 dark:bg-purple-950/30',
    textColor: 'text-purple-600 dark:text-purple-400',
    borderColor: 'border-purple-200 dark:border-purple-800'
  },
  warning: {
    icon: AlertTriangle,
    label: 'Aviso',
    bgColor: 'bg-orange-50 dark:bg-orange-950/30',
    textColor: 'text-orange-600 dark:text-orange-400',
    borderColor: 'border-orange-200 dark:border-orange-800'
  }
}

export default function NotificationPanel({
  isOpen,
  onClose,
  notifications
}: NotificationPanelProps) {
  const handleNotificationClick = (notification: Notification) => {
    console.log('Notificação clicada:', notification)
    // Aqui você pode adicionar lógica para marcar como lida
  }

  return (
    <div
      className={`
        fixed top-0 right-0 h-full w-full sm:w-[400px] 
        bg-white dark:bg-slate-900 
        shadow-2xl
        transform transition-transform duration-300 ease-in-out
        flex flex-col
        z-50
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}
    >
      {/* Header */}
      <div className="flex-shrink-0 flex items-center justify-between p-4 border-b border-gray-200 dark:border-slate-700">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Notificações
        </h2>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-slate-800 hover:bg-red-500 hover:text-white transition-colors duration-200"
          aria-label="Fechar notificações"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full p-6 text-center">
            <div className="text-6xl mb-4">🔔</div>
            <p className="text-gray-500 dark:text-gray-400">
              Nenhuma notificação
            </p>
          </div>
        ) : (
          notifications.slice(0, 3).map((notification) => {
            const config = NotificationTypeConfig[notification.type]
            const IconComponent = config.icon

            return (
              <div
                key={notification.id}
                onClick={() => handleNotificationClick(notification)}
                className={`
                  p-4 border-b border-gray-200 dark:border-slate-700 
                  cursor-pointer transition-all duration-200
                  hover:bg-gray-50 dark:hover:bg-slate-800
                  ${notification.unread ? 'bg-purple-50/30 dark:bg-purple-950/20 border-l-4 border-l-purple-600' : ''}
                `}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                    {notification.title}
                  </h3>
                  <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap ml-2">
                    {notification.time}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {notification.message}
                </p>

                <div className="flex items-center gap-2">
                  <span className={`
                    inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium
                    ${config.bgColor} ${config.textColor}
                  `}>
                    <IconComponent className="w-3 h-3" />
                    {config.label}
                  </span>
                  
                  {notification.unread && (
                    <span className="w-2 h-2 bg-purple-600 rounded-full" />
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Footer - Sempre visível quando há notificações */}
      {notifications.length > 0 && (
        <div className="flex-shrink-0 p-4 border-t border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800">
          <button
            // onClick={onViewAll}
            className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors duration-200"
          >
            Ver Todas as Notificações
          </button>
        </div>
      )}
    </div>
  )
}