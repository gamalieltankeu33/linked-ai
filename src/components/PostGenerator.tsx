'use client'

import { Button } from '@/components/ui/Button'
import { Sparkles, Send, RefreshCw, MessageSquare, Check } from 'lucide-react'
import { useState } from 'react'
import { savePost } from '@/app/dashboard/actions/posts'
import { generateLinkedInPost } from '@/app/dashboard/actions/ai'
import { cn } from '@/lib/utils'

interface PostGeneratorProps {
  onGenerate?: (topic: string) => void
}

export function PostGenerator({ onGenerate }: PostGeneratorProps) {
  const [topic, setTopic] = useState('')
  const [generating, setGenerating] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [tone, setTone] = useState('Professionnel')
  const [result, setResult] = useState('')

  const tones = [
    { name: 'Professionnel', icon: '👔' },
    { name: 'Humoristique', icon: '😄' },
    { name: 'Inspirant', icon: '✨' },
    { name: 'Minimaliste', icon: '🌑' },
  ]

  const handleGenerate = async () => {
    if (!topic) return
    setGenerating(true)
    setResult('')
    
    try {
      const { content, error } = await generateLinkedInPost(topic, tone)
      if (error) {
        alert(error)
      } else if (content) {
        setResult(content)
      }
      if (onGenerate) onGenerate(topic)
    } catch (err: any) {
      alert("Erreur lors de la génération")
    } finally {
      setGenerating(false)
      setSaved(false)
    }
  }

  const handleSave = async () => {
    if (!result || !topic) return
    setSaving(true)
    const { error } = await savePost(topic, result)
    setSaving(false)
    if (!error) {
      setSaved(true)
    } else {
      alert("Erreur lors de la sauvegarde : " + error)
    }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm transition-all hover:shadow-md">
          <label className="block text-sm font-bold text-slate-700 mb-3">Quel est le sujet de votre post ?</label>
          <textarea 
            className="w-full h-40 px-4 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none text-slate-800 placeholder:text-slate-400"
            placeholder="Ex: Les bénéfices de l'IA générative pour les RH..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
          <div className="mt-8">
            <label className="block text-sm font-bold text-slate-700 mb-4">Choisissez votre ton</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
               {tones.map((t) => (
                 <button
                   key={t.name}
                   onClick={() => setTone(t.name)}
                   className={cn(
                     "flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all",
                     tone === t.name 
                       ? "bg-primary/5 border-primary/40 text-primary shadow-sm" 
                       : "bg-white border-slate-100 text-slate-500 hover:bg-slate-50"
                   )}
                 >
                   <span className="text-xl">{t.icon}</span>
                   <span className="text-xs font-semibold">{t.name}</span>
                 </button>
               ))}
            </div>
          </div>
          
          <div className="mt-8 flex flex-wrap gap-3">
            <Button 
              onClick={handleGenerate} 
              disabled={generating || !topic}
              className="gap-2 px-8 h-12 text-base rounded-xl shadow-lg shadow-primary/20"
            >
              {generating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {generating ? 'Génération...' : 'Générer la magie'}
            </Button>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-3xl border border-blue-100/50">
           <h3 className="text-sm font-bold text-blue-900 mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600" />
              Conseil d'expert
           </h3>
           <p className="text-sm text-blue-800 leading-relaxed opacity-80">
              Les posts avec une question à la fin génèrent en moyenne 40% d'engagement supplémentaire. N'oubliez pas d'interpeller votre audience !
           </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-[550px] relative">
        <div className="px-6 py-4 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
          <span className="text-sm font-semibold text-slate-700">Aperçu du contenu</span>
          <div className="flex gap-2">
            {result && (
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-slate-500 hover:text-primary transition-colors"
                onClick={() => navigator.clipboard.writeText(result)}
              >
                Copier
              </Button>
            )}
          </div>
        </div>
        
        <div className="flex-1 p-8 overflow-y-auto font-sans text-slate-800 whitespace-pre-wrap leading-relaxed scrollbar-thin scrollbar-thumb-slate-200">
          {result ? (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              {result}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-6 text-center px-4">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center">
                <Send className="w-8 h-8 opacity-20" />
              </div>
              <div>
                <p className="font-semibold text-slate-600">En attente de votre sujet</p>
                <p className="text-sm mt-1 max-w-[200px]">Votre contenu généré par IA apparaîtra ici.</p>
              </div>
            </div>
          )}
        </div>

        {result && (
          <div className="p-4 border-t border-slate-50 bg-slate-50/30 flex justify-end items-center gap-4">
            <span className="text-xs text-slate-400 mr-auto ml-2">~{result.split(' ').length} mots</span>
            <Button 
              variant={saved ? "ghost" : "secondary"} 
              size="sm" 
              className="rounded-xl gap-2"
              onClick={handleSave}
              disabled={saving || saved}
            >
              {saving ? <RefreshCw className="w-4 h-4 animate-spin" /> : (saved ? <Check className="w-4 h-4 text-green-500" /> : null)}
              {saved ? 'Enregistré' : (saving ? 'Sauvegarde...' : 'Sauvegarder')}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
