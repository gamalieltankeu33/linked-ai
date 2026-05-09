'use client'

import { Button } from '@/components/ui/Button'
import { Bell, Lock, Globe, CreditCard, ChevronRight, Check, Sparkles } from 'lucide-react'
import { createCheckoutSession } from '@/app/dashboard/actions/stripe'
import { createClient } from '@/lib/supabase-client'
import { useEffect, useState } from 'react'

export default function SettingsPage() {
  const [currentPlan, setCurrentPlan] = useState('free')

  useEffect(() => {
    async function loadProfile() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data } = await supabase.from('profiles').select('plan').eq('id', user.id).single()
        if (data) setCurrentPlan(data.plan)
      }
    }
    loadProfile()
  }, [])
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Paramètres</h1>
          <p className="text-slate-500 mt-2">Configurez vos préférences et la sécurité de votre compte.</p>
        </div>
        <div className={cn(
          "px-4 py-2 rounded-2xl font-bold text-sm border flex items-center gap-2",
          currentPlan === 'pro' ? "bg-primary/10 border-primary text-primary" : 
          currentPlan === 'basic' ? "bg-blue-50 border-blue-200 text-blue-600" :
          "bg-slate-50 border-slate-200 text-slate-500"
        )}>
          {currentPlan === 'pro' ? <Sparkles className="w-4 h-4" /> : null}
          Plan {currentPlan.toUpperCase()}
        </div>
      </div>

      <div id="pricing-section" className="grid md:grid-cols-2 gap-8 max-w-4xl">
        <PricingCard 
          title="Plan Basique"
          price="9€"
          period="/ mois"
          description="Idéal pour les créateurs qui débutent."
          features={['30 posts par mois', 'Support par email', 'Accès à tous les styles']}
          priceId={process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_BASIC!}
        />
        <PricingCard 
          title="Plan Pro"
          price="29€"
          period="/ mois"
          description="Pour ceux qui veulent dominer LinkedIn."
          features={['Posts illimités', 'Support prioritaire', 'IA Avancée', 'Analytique']}
          highlight
          priceId={process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_PRO!}
        />
      </div>

      <div className="max-w-3xl space-y-4 pt-12">
        <h2 className="text-xl font-bold text-slate-900 mb-6">Préférences du compte</h2>
        <SettingItem 
          icon={<Bell className="w-5 h-5 text-orange-500" />}
          title="Notifications"
          description="Gérez les alertes par email et les notifications push."
        />
        <SettingItem 
          icon={<Lock className="w-5 h-5 text-green-500" />}
          title="Sécurité & Mot de passe"
          description="Mettez à jour votre mot de passe et activez la 2FA."
        />
        <SettingItem 
          icon={<Globe className="w-5 h-5 text-blue-500" />}
          title="Langue & Région"
          description="Choisissez votre langue préférée et votre fuseau horaire."
        />
        <a href="#pricing-section">
          <SettingItem 
            icon={<CreditCard className="w-5 h-5 text-purple-500" />}
            title="Abonnement & Facturation"
            description="Gérez votre plan et consultez vos factures."
          />
        </a>
      </div>

      <div className="pt-8 border-t border-slate-100">
         <h3 className="text-lg font-bold text-red-600 mb-4">Zone de danger</h3>
         <div className="bg-red-50 border border-red-100 p-6 rounded-3xl flex items-center justify-between">
            <div>
               <div className="font-bold text-red-900">Supprimer le compte</div>
               <div className="text-sm text-red-700">Cette action est irréversible. Toutes vos données seront effacées.</div>
            </div>
            <Button variant="ghost" className="text-red-600 hover:bg-red-100 hover:text-red-700">Supprimer</Button>
         </div>
      </div>
    </div>
  )
}

function SettingItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="group flex items-center justify-between p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:border-primary/20 hover:shadow-md transition-all cursor-pointer">
      <div className="flex items-center gap-6">
        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100 group-hover:bg-white transition-colors">
          {icon}
        </div>
        <div>
          <div className="font-bold text-slate-900">{title}</div>
          <div className="text-sm text-slate-500">{description}</div>
        </div>
      </div>
      <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-primary transition-colors" />
    </div>
  )
}

function PricingCard({ title, price, period, description, features, highlight, priceId }: { 
  title: string, 
  price: string, 
  period: string, 
  description: string, 
  features: string[], 
  highlight?: boolean,
  priceId: string
}) {
  return (
    <div className={cn(
      "p-8 rounded-[2.5rem] border flex flex-col h-full transition-all hover:scale-[1.02] duration-300",
      highlight 
        ? "bg-slate-900 border-slate-900 text-white shadow-2xl shadow-slate-200" 
        : "bg-white border-slate-100 shadow-sm"
    )}>
      <div className="mb-6">
        <div className={cn(
          "text-sm font-bold uppercase tracking-wider mb-4",
          highlight ? "text-primary" : "text-slate-400"
        )}>{title}</div>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold tracking-tight">{price}</span>
          <span className={cn("text-sm", highlight ? "text-slate-400" : "text-slate-500")}>{period}</span>
        </div>
        <p className={cn("text-sm mt-4", highlight ? "text-slate-400" : "text-slate-500")}>{description}</p>
      </div>

      <div className="space-y-4 mb-8 flex-1">
        {features.map((feature) => (
          <div key={feature} className="flex items-center gap-3">
            <div className={cn(
              "w-5 h-5 rounded-full flex items-center justify-center",
              highlight ? "bg-primary/20" : "bg-primary/10"
            )}>
              <Check className="w-3 h-3 text-primary" />
            </div>
            <span className="text-sm">{feature}</span>
          </div>
        ))}
      </div>

      <Button 
        className={cn(
          "w-full h-12 rounded-2xl font-bold",
          highlight ? "bg-primary hover:bg-primary/90 text-white border-none" : "bg-slate-50 hover:bg-slate-100 text-slate-900 border-none"
        )}
        onClick={() => createCheckoutSession(priceId)}
      >
        Choisir ce plan
      </Button>
    </div>
  )
}

import { cn } from '@/lib/utils'
