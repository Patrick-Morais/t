'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { z } from 'zod';
import Header from '@/components/header/HeaderOrganizacao'
import { getProfile, UserData } from '@/services/profileService';
import OrganizationsPage from '@/components/organizationSchema/homepage';

// Mock de notificações - Em produção viria da API
const mockNotifications = [
  {
    id: 1,
    title: 'Nova reserva confirmada',
    message: 'Sala de Reunião A foi reservada para 15/10/2025 às 14:00',
    time: '5 min',
    unread: true,
    type: 'info' as const
  },
  {
    id: 2,
    title: 'Solicitação de permuta',
    message: 'João Pedro solicitou permuta da Sala B para Sala C',
    time: '1 hora',
    unread: true,
    type: 'exchange' as const
  },
  {
    id: 3,
    title: 'Manutenção agendada',
    message: 'Manutenção programada para amanhã das 8h às 12h',
    time: '3 horas',
    unread: false,
    type: 'warning' as const
  }
]

export default function OrganizacaoPage() {
  const router = useRouter()
  const [userData, setUserData] = useState<UserData | null>(null)

  // Dados do usuário
  const handleGetProfileInfo = async () => {
    try {
      const userData = await getProfile()
      setUserData(userData)

    } catch (error) {
      console.error('Erro ao obter perfil:', error)
      // manter userData como null — o header e painéis já tratam null
    }
  }

  useEffect(() => {
    handleGetProfileInfo()
  }, []) 


  return (
    <div className="min-h-screen bg-gray-50 bg-white dark:bg-slate-900">
      {/* Header */}
      <Header userData={userData} notifications={mockNotifications}  />

      {/* Conteúdo principal - Formulário de criação de organização */}
      <main className="">
        <OrganizationsPage />
      </main>
    </div>
  )
}