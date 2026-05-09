'use client'

import { PostCard } from '@/components/PostCard'
import { Search, Filter, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { getPostHistory } from '@/app/dashboard/actions/posts'
import { useEffect, useState } from 'react'

export default function HistoryPage() {
  const [posts, setPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadHistory() {
      const { data } = await getPostHistory()
      if (data) setPosts(data)
      setLoading(false)
    }
    loadHistory()
  }, [])
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Historique</h1>
          <p className="text-slate-500 mt-1">Retrouvez toutes vos créations passées.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative group">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Rechercher..." 
              className="pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
            />
          </div>
          <Button variant="outline" size="md" className="gap-2 rounded-xl">
            <Filter className="w-4 h-4" /> Filtrer
          </Button>
        </div>
      </div>

      <div className="grid gap-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <Loader2 className="w-8 h-8 animate-spin mb-4" />
            <p>Chargement de votre historique...</p>
          </div>
        ) : posts.length > 0 ? (
          posts.map((item) => (
            <PostCard 
              key={item.id}
              topic={item.topic}
              date={new Date(item.created_at).toLocaleDateString('fr-FR', { 
                day: 'numeric', 
                month: 'long',
                hour: '2-digit',
                minute: '2-digit'
              })}
              content={item.content}
            />
          ))
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
            <p className="text-slate-500">Aucun post enregistré pour le moment.</p>
          </div>
        )}
      </div>
    </div>
  )
}
