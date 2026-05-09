import { PostGenerator } from '@/components/PostGenerator'

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Studio de Création</h1>
        <p className="text-slate-500 mt-1">Générez votre prochain post viral en quelques secondes.</p>
      </div>

      <PostGenerator />
      
      {/* Quick Stats or Tips */}
      <div className="grid md:grid-cols-3 gap-6 mt-12">
         <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Générés</span>
            <div className="text-2xl font-bold text-slate-900 mt-1">24</div>
         </div>
         <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Crédits</span>
            <div className="text-2xl font-bold text-slate-900 mt-1">150 / 200</div>
         </div>
         <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Plan</span>
            <div className="text-2xl font-bold text-primary mt-1">Premium</div>
         </div>
      </div>
    </div>
  )
}
