import { Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side: Form */}
      <div className="flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
           {children}
        </div>
      </div>

      {/* Right Side: Visual/Branding */}
      <div className="hidden lg:flex bg-slate-900 items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
        <div className="absolute top-0 right-0 p-8">
           <Link href="/" className="flex items-center gap-2">
             <Sparkles className="w-6 h-6 text-primary" />
             <span className="text-xl font-bold tracking-tight text-white">Linked<span className="text-primary">AI</span></span>
           </Link>
        </div>

        <div className="relative z-10 text-center max-w-lg">
           <h2 className="text-4xl font-bold text-white mb-6">
             Révolutionnez votre présence sur LinkedIn
           </h2>
           <p className="text-slate-400 text-lg leading-relaxed mb-12">
             "LinkedAI a multiplié par 3 mon engagement en seulement deux semaines. C'est l'outil indispensable pour tout créateur sérieux."
           </p>
           <div className="flex items-center justify-center gap-4">
              <div className="flex -space-x-3">
                 {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-[10px] text-white">
                       U{i}
                    </div>
                 ))}
              </div>
              <p className="text-sm text-slate-500">+500 professionnels nous font confiance</p>
           </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-primary/5 to-transparent"></div>
      </div>
    </div>
  )
}
