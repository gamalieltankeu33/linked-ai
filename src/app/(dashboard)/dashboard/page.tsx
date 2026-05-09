'use client'

import { motion } from 'framer-motion'
import { 
  Sparkles, 
  TrendingUp, 
  Users, 
  Eye,
  ArrowUpRight,
  PenTool,
  History
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Bienvenue sur votre Dashboard 🚀</h1>
        <p className="text-slate-500 mt-2">Voici un aperçu de votre activité et de vos performances.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Posts Générés" 
          value="12" 
          change="+3 cette semaine"
          icon={<PenTool className="w-6 h-6 text-primary" />}
        />
        <StatCard 
          title="Vues Estimées" 
          value="1.2k" 
          change="+15%"
          icon={<Eye className="w-6 h-6 text-blue-500" />}
        />
        <StatCard 
          title="Engagement" 
          value="4.8%" 
          change="+0.5%"
          icon={<TrendingUp className="w-6 h-6 text-green-500" />}
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Quick Actions */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
          <h2 className="text-xl font-bold mb-6 text-slate-900">Actions Rapides</h2>
          <div className="grid gap-4">
             <Link href="/dashboard/generate">
               <div className="group flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/20 hover:bg-primary/5 transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                     <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                        <PenTool className="w-5 h-5 text-primary" />
                     </div>
                     <div>
                        <div className="font-semibold text-slate-900">Générer un post</div>
                        <div className="text-sm text-slate-500">Créez du contenu en 1 clic</div>
                     </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-primary transition-colors" />
               </div>
             </Link>

             <Link href="/dashboard/history">
               <div className="group flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/20 hover:bg-primary/5 transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                     <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                        <History className="w-5 h-5 text-blue-500" />
                     </div>
                     <div>
                        <div className="font-semibold text-slate-900">Voir l'historique</div>
                        <div className="text-sm text-slate-500">Retrouvez vos créations</div>
                     </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-primary transition-colors" />
               </div>
             </Link>
          </div>
        </div>

        {/* Tips / Tutorial */}
        <div className="bg-primary p-8 rounded-[2rem] text-white relative overflow-hidden shadow-xl shadow-primary/20">
           <div className="relative z-10">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                 <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold mb-2">Astuce du jour</h2>
              <p className="text-primary-foreground/80 leading-relaxed mb-6">
                Utilisez des questions ouvertes à la fin de vos posts pour doubler votre taux d'engagement. L'algorithme adore les discussions !
              </p>
              <Button variant="secondary" className="bg-white text-primary hover:bg-slate-50 border-none">
                 En savoir plus
              </Button>
           </div>
           <Sparkles className="absolute -bottom-10 -right-10 w-48 h-48 opacity-10 rotate-12" />
        </div>
      </div>
    </div>
  )
}

function StatCard({ title, value, change, icon }: { title: string, value: string, change: string, icon: React.ReactNode }) {
  return (
    <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100">
          {icon}
        </div>
        <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full">{change}</span>
      </div>
      <div>
        <div className="text-sm font-medium text-slate-500">{title}</div>
        <div className="text-3xl font-bold text-slate-900 mt-1">{value}</div>
      </div>
    </div>
  )
}
