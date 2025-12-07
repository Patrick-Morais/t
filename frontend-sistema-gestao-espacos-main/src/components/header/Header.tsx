"use client";

import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation'; 
import Link from "next/link";
import Logo from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Header() {
  const pathname = usePathname(); // ← pega URL atual

  // Esconde botões em /login e /register
  const showAuthButtons = pathname !== '/login' && pathname !== '/register';

  return (
        <header className="fixed top-0 left-0 right-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-700 z-50">
        <div className="w-full px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link href="/">
            <Logo />
          </Link>

          {/* Navigation */}
          <div className="flex items-center gap-4">
            {/* Botões Entrar/Cadastrar (esconde em /login e /register) */}
            {showAuthButtons && (
              <>
                <Link href="/login">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors cursor-pointer
                              border-2 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
                  >
                    Entrar
                  </Button>
                </Link>
                
                <Link href="/register">
                  <Button 
                    size="sm"
                    className="bg-violet-600 hover:bg-violet-700 text-white shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer"
                  >
                    Cadastrar
                  </Button>
                </Link>
              </>
            )}
            {/* Theme Toggle */}
            <ThemeToggle />
          </div>
        </div>
      </header>
      );
}