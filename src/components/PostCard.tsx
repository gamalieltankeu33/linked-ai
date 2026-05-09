'use client'

import { Button } from '@/components/ui/Button'
import { Copy, History, MoreVertical, Trash2, ExternalLink } from 'lucide-react'

interface PostCardProps {
  topic: string
  date: string
  content: string
}

export function PostCard({ topic, date, content }: PostCardProps) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:border-primary/20 hover:shadow-md transition-all group relative">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
             <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors">{topic}</h3>
             <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-wider">LinkedIn</span>
          </div>
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <History className="w-3 h-3" /> {date}
          </span>
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 w-8 p-0 text-slate-400 hover:text-primary"
            onClick={() => navigator.clipboard.writeText(content)}
          >
            <Copy className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 w-8 p-0 text-slate-400 hover:text-red-500"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      <div className="relative">
        <p className="text-slate-600 text-sm line-clamp-3 leading-relaxed pr-4">
          {content}
        </p>
        <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between items-center">
            <button className="text-xs font-semibold text-primary flex items-center gap-1 hover:underline">
                Voir les détails <ExternalLink className="w-3 h-3" />
            </button>
            <span className="text-[10px] text-slate-300 font-medium">Post #{Math.floor(Math.random() * 1000)}</span>
        </div>
      </div>
    </div>
  )
}
