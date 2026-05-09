'use client'

import Link from 'next/link'
import { Button } from './ui/Button'
import { Sparkles, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <Link href="/" className="text-xl font-bold tracking-tight text-foreground">
              Linked<span className="text-primary">AI</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Fonctionnalités
            </Link>
            <Link href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Tarifs
            </Link>
            <Link href="#testimonials" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Témoignages
            </Link>
            <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Connexion
            </Link>
            <Link href="/register">
              <Button size="sm">Essayer gratuitement</Button>
            </Link>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-muted-foreground hover:text-foreground">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={cn(
        "md:hidden absolute w-full bg-background border-b transition-all duration-300 overflow-hidden",
        isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="px-4 pt-2 pb-6 space-y-2">
          <Link href="#features" className="block px-3 py-2 text-base font-medium text-muted-foreground">Fonctionnalités</Link>
          <Link href="#pricing" className="block px-3 py-2 text-base font-medium text-muted-foreground">Tarifs</Link>
          <Link href="#testimonials" className="block px-3 py-2 text-base font-medium text-muted-foreground">Témoignages</Link>
          <Link href="/login" className="block px-3 py-2 text-base font-medium text-muted-foreground">Connexion</Link>
          <div className="px-3 py-2">
            <Link href="/register" className="w-full">
              <Button className="w-full">Essayer gratuitement</Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
