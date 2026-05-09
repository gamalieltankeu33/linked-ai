'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Sparkles, 
  LayoutDashboard, 
  PenTool, 
  History, 
  Settings, 
  LogOut,
  User
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { signOut } from '@/app/auth/actions'
import { User as SupabaseUser } from '@supabase/supabase-js'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Générateur', href: '/dashboard/generate', icon: PenTool },
  { name: 'Historique', href: '/dashboard/history', icon: History },
  { name: 'Mon Profil', href: '/dashboard/profile', icon: User },
  { name: 'Paramètres', href: '/dashboard/settings', icon: Settings },
]

export function Sidebar({ user }: { user: SupabaseUser }) {
  const pathname = usePathname()
  const userName = user.user_metadata?.first_name || user.email?.split('@')[0]

  return (
    <div className="flex flex-col w-64 bg-white border-r border-slate-100 h-screen sticky top-0">
      <div className="flex items-center gap-2 px-6 h-16 border-b border-slate-50">
        <Sparkles className="w-6 h-6 text-primary" />
        <span className="text-xl font-bold tracking-tight">Linked<span className="text-primary">AI</span></span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all",
                isActive 
                  ? "bg-primary/5 text-primary" 
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-slate-400")} />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-slate-50">
        <div className="px-3 py-4 mb-2">
           <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Connecté en tant que</div>
           <div className="text-sm font-semibold text-slate-900 truncate">{userName}</div>
        </div>
        <form action={signOut}>
          <button className="flex items-center gap-3 px-3 py-2 w-full rounded-xl text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all">
            <LogOut className="w-5 h-5" />
            Déconnexion
          </button>
        </form>
      </div>
    </div>
  )
}
