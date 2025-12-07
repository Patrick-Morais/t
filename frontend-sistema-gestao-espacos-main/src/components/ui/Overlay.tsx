'use client'

import { useEffect } from 'react'

interface OverlayProps {
  isOpen: boolean
  onClose: () => void
  zIndex?: number
}

export default function Overlay({ isOpen, onClose, zIndex = 40 }: OverlayProps) {

  // Previne scroll do body quando overlay está aberto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 cursor-pointer`}
      style={{ zIndex }}
      onClick={onClose}
      aria-hidden="true"
      role="button"
      tabIndex={-1}
    />
  )
}