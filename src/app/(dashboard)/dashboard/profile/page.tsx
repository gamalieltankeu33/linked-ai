'use client'

import { Button } from '@/components/ui/Button'
import { User, Mail, Camera, Shield, CreditCard, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function ProfilePage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Mon Profil</h1>
        <p className="text-slate-500 mt-2">Gérez vos informations personnelles et votre compte.</p>
      </div>

      <div className="max-w-2xl bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 space-y-8">
          {/* Avatar Section */}
          <div className="flex items-center gap-6">
            <div className="relative group">
              <div className="w-24 h-24 bg-slate-100 rounded-[2rem] flex items-center justify-center border-2 border-dashed border-slate-200 group-hover:bg-slate-50 transition-colors">
                <User className="w-10 h-10 text-slate-400" />
              </div>
              <button className="absolute -bottom-2 -right-2 p-2 bg-white rounded-xl shadow-md border border-slate-100 text-slate-500 hover:text-primary transition-colors">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">Votre Avatar</h3>
              <p className="text-sm text-slate-500">Cliquez pour modifier votre photo de profil.</p>
            </div>
          </div>

          <hr className="border-slate-50" />

          {/* Form Section */}
          <div className="grid gap-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Prénom</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-slate-50/50"
                  defaultValue="Utilisateur"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Nom</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-slate-50/50"
                  defaultValue="Demo"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="email" 
                    disabled
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-100 text-slate-500 cursor-not-allowed"
                    defaultValue="votre-email@exemple.com"
                  />
                </div>
                <Button variant="outline" size="md">Changer</Button>
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-4">
            <Button variant="ghost">Annuler</Button>
            <Button>Enregistrer les modifications</Button>
          </div>
        </div>
      </div>

      {/* Subscription Card Shortcut */}
      <div className="max-w-2xl bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2rem] p-8 text-white shadow-xl shadow-slate-200">
         <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-primary" />
               </div>
               <div>
                  <h3 className="text-xl font-bold">Abonnement</h3>
                  <p className="text-slate-400 text-sm">Gérez votre plan de facturation</p>
               </div>
            </div>
            <Link href="/dashboard/settings#pricing-section">
               <Button className="bg-white text-slate-900 hover:bg-slate-100 gap-2">
                  Voir les plans <ArrowRight className="w-4 h-4" />
               </Button>
            </Link>
         </div>
         <div className="text-sm text-slate-400 border-t border-white/5 pt-6">
            Vous utilisez actuellement le <span className="text-white font-bold">Plan Gratuit</span>. Passez au plan Pro pour débloquer la génération illimitée.
         </div>
      </div>
    </div>
  )
}
