'use client'

import { Button } from '@/components/ui/Button'
import { Sparkles, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

import { login } from '@/app/auth/actions'

export default function LoginPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    const formData = new FormData(e.currentTarget)
    const result = await login(formData)
    
    if (result?.error) {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <>
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Retour à l'accueil
      </Link>
      
      <div className="flex flex-col mb-8">
        <div className="bg-primary/10 w-12 h-12 flex items-center justify-center rounded-2xl mb-4">
          <Sparkles className="w-6 h-6 text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Bon retour !</h1>
        <p className="text-slate-500 mt-1">Accédez à votre studio de création</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm border border-red-100">
            {error}
          </div>
        )}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
          <input 
            type="email" 
            name="email"
            required
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-slate-50/50"
            placeholder="nom@exemple.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Mot de passe</label>
          <input 
            type="password" 
            name="password"
            required
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-slate-50/50"
            placeholder="••••••••"
          />
        </div>
        <Button className="w-full h-12 text-base rounded-xl" disabled={loading}>
          {loading ? 'Connexion...' : 'Se connecter'}
        </Button>
      </form>

      <div className="mt-8 pt-8 border-t border-slate-100">
        <p className="text-slate-500 text-sm text-center">
          Pas encore de compte ?{' '}
          <Link href="/register" className="text-primary font-semibold hover:underline">
            Créer un compte
          </Link>
        </p>
      </div>
    </>
  )
}
