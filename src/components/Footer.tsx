'use client'

import { Sparkles } from 'lucide-react'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold tracking-tight">Linked<span className="text-primary">AI</span></span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              La plateforme n°1 pour les créateurs LinkedIn qui veulent passer au niveau supérieur.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-4">Produit</h4>
            <ul className="space-y-2">
              <li><Link href="#features" className="text-slate-500 text-sm hover:text-primary transition-colors">Fonctionnalités</Link></li>
              <li><Link href="#pricing" className="text-slate-500 text-sm hover:text-primary transition-colors">Tarifs</Link></li>
              <li><Link href="#" className="text-slate-500 text-sm hover:text-primary transition-colors">API</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Compagnie</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-slate-500 text-sm hover:text-primary transition-colors">À propos</Link></li>
              <li><Link href="#" className="text-slate-500 text-sm hover:text-primary transition-colors">Blog</Link></li>
              <li><Link href="#" className="text-slate-500 text-sm hover:text-primary transition-colors">Carrières</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Légal</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-slate-500 text-sm hover:text-primary transition-colors">Confidentialité</Link></li>
              <li><Link href="#" className="text-slate-500 text-sm hover:text-primary transition-colors">CGU</Link></li>
              <li><Link href="#" className="text-slate-500 text-sm hover:text-primary transition-colors">Cookies</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-xs">
            © 2026 LinkedAI. Fait avec passion pour les créateurs.
          </p>
        </div>
      </div>
    </footer>
  )
}
