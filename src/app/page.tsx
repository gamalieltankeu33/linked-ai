'use client'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/Button'
import { motion } from 'framer-motion'
import { 
  Sparkles, 
  Zap, 
  Shield, 
  BarChart3, 
  ArrowRight, 
  CheckCircle2, 
  Target, 
  Clock, 
  TrendingUp,
  Star,
  Quote
} from 'lucide-react'
import Link from 'next/link'

export default function LandingPage() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  }

  return (
    <div className="min-h-screen bg-white overflow-hidden font-sans">
      <Navbar />
      
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1000px] pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 blur-[120px] rounded-full"></div>
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-blue-200/10 blur-[100px] rounded-full"></div>
      </div>

      {/* Hero Section */}
      <section className="pt-40 pb-24 px-4 relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-8 border border-primary/20 shadow-sm">
              <Sparkles className="w-4 h-4" />
              L'IA n°1 pour votre personal branding
            </span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-slate-900 mb-8 leading-[1.1]">
              Devenez une voix <br />
              <span className="gradient-text">incontournable</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto mb-12 leading-relaxed">
              LinkedAI transforme vos idées en posts LinkedIn viraux. Boostez votre visibilité et votre autorité sans passer des heures à rédiger.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/register">
                <Button size="lg" className="px-10 h-14 text-lg gap-3 rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
                  Commencer gratuitement <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="#features">
                <Button variant="outline" size="lg" className="px-10 h-14 text-lg rounded-2xl border-slate-200 hover:bg-slate-50 transition-all">
                  Découvrir la magie
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Social Proof Badges */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-16 flex items-center justify-center gap-8 text-slate-400 grayscale opacity-70"
          >
             <div className="text-sm font-bold tracking-widest uppercase">Utilisé par des talents de</div>
             <div className="h-6 w-px bg-slate-200"></div>
             <div className="flex gap-8 font-black text-xl">
                <span>GOOGLE</span>
                <span>STRIPE</span>
                <span>META</span>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-4 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
                Pourquoi choisir LinkedAI pour votre contenu ?
              </h2>
              <div className="space-y-8 mt-12">
                <BenefitItem 
                  icon={<Target className="w-6 h-6 text-primary" />}
                  title="Précision Chirurgicale"
                  description="Notre IA analyse votre audience pour générer du contenu qui résonne avec leurs besoins réels."
                />
                <BenefitItem 
                  icon={<Clock className="w-6 h-6 text-primary" />}
                  title="Gain de Temps Massif"
                  description="Passez de l'idée au post publié en moins de 60 secondes chrono."
                />
                <BenefitItem 
                  icon={<TrendingUp className="w-6 h-6 text-primary" />}
                  title="Engagement Garanti"
                  description="Des structures éprouvées pour maximiser les likes, commentaires et partages."
                />
              </div>
            </motion.div>
            <motion.div 
              {...fadeInUp}
              className="relative"
            >
              <div className="absolute -inset-4 bg-primary/10 rounded-[3rem] rotate-2 scale-95 opacity-50"></div>
              <div className="relative bg-white rounded-3xl p-6 shadow-2xl border border-slate-100">
                 {/* LinkedIn Post UI Mockup */}
                 <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-slate-200 rounded-full"></div>
                    <div className="space-y-1">
                       <div className="h-3 w-24 bg-slate-200 rounded"></div>
                       <div className="h-2 w-16 bg-slate-100 rounded"></div>
                    </div>
                 </div>
                 <div className="space-y-2 mb-4">
                    <div className="h-3 w-full bg-slate-100 rounded"></div>
                    <div className="h-3 w-full bg-slate-100 rounded"></div>
                    <div className="h-3 w-2/3 bg-slate-100 rounded"></div>
                 </div>
                 <div className="aspect-video bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100 mb-4">
                    <TrendingUp className="w-12 h-12 text-primary/20" />
                 </div>
                 <div className="flex justify-between border-t border-slate-50 pt-4">
                    <div className="h-4 w-12 bg-slate-50 rounded"></div>
                    <div className="h-4 w-12 bg-slate-50 rounded"></div>
                    <div className="h-4 w-12 bg-slate-50 rounded"></div>
                 </div>
                 
                 {/* Floating Badge */}
                 <div className="absolute -top-4 -right-4 bg-primary text-white p-4 rounded-2xl shadow-xl animate-bounce">
                    <Sparkles className="w-6 h-6" />
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Fonctionnalités surpuissantes</h2>
            <p className="text-slate-600 text-lg">Tout ce dont vous avez besoin pour dominer LinkedIn.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="w-6 h-6 text-primary" />}
              title="Génération Multimodale"
              description="Créez des posts à partir de textes, liens, vidéos ou simples idées vocales."
            />
            <FeatureCard 
              icon={<Shield className="w-6 h-6 text-primary" />}
              title="Identité de Marque"
              description="Entraînez l'IA sur vos anciens posts pour qu'elle adopte parfaitement votre ton."
            />
            <FeatureCard 
              icon={<BarChart3 className="w-6 h-6 text-primary" />}
              title="Optimisation Algorithmique"
              description="Suggère le meilleur moment pour poster et les hashtags les plus porteurs."
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Ils nous font confiance</h2>
            <div className="flex justify-center gap-1 mt-2">
               {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
             <TestimonialCard 
               content="LinkedAI a littéralement sauvé ma présence sur LinkedIn. Je publie 3 fois par semaine maintenant sans aucun effort."
               author="Thomas Durand"
               role="Ghostwriter Freelance"
             />
             <TestimonialCard 
               content="L'IA comprend parfaitement les nuances du marché français. C'est bluffant de réalisme."
               author="Sophie Martin"
               role="CEO chez TechVenture"
             />
             <TestimonialCard 
               content="Un investissement rentabilisé dès le premier mois. Mon engagement a fait un bond de 300%."
               author="Marc Lefebvre"
               role="Coach en Leadership"
             />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-4 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Des tarifs transparents</h2>
            <p className="text-slate-600">Choisissez le plan qui correspond à vos ambitions.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <PricingCard 
              title="Gratuit"
              price="0"
              description="Pour tester la puissance de l'IA"
              features={["5 posts par mois", "Modèles de base", "Support communauté"]}
              buttonText="Démarrer"
            />
            <PricingCard 
              title="Pro"
              price="29"
              description="Pour les créateurs sérieux"
              features={["Posts illimités", "IA personnalisée", "Analyse d'engagement", "Support Prioritaire"]}
              popular
              buttonText="Choisir Pro"
            />
            <PricingCard 
              title="Enterprise"
              price="99"
              description="Pour les équipes et agences"
              features={["Multi-comptes", "API dédiée", "Account Manager", "Formations IA"]}
              buttonText="Contactez-nous"
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto text-center bg-primary rounded-[3rem] p-12 md:p-20 text-primary-foreground relative overflow-hidden shadow-2xl shadow-primary/40">
           {/* Abstract Background Elements */}
           <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-white/20 rounded-full blur-3xl"></div>
           <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-white/20 rounded-full blur-3xl"></div>
           
           <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10 leading-tight">
             Prêt à dominer <br /> votre secteur ?
           </h2>
           <p className="text-primary-foreground/90 text-xl mb-12 max-w-2xl mx-auto relative z-10">
             Rejoignez +2,000 professionnels qui ont déjà automatisé leur croissance sur LinkedIn avec LinkedAI.
           </p>
           <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
             <Link href="/register">
               <Button size="lg" className="px-12 h-16 text-xl font-bold rounded-2xl bg-white text-primary hover:bg-slate-100 border-none shadow-xl transition-all">
                 Essayer gratuitement
               </Button>
             </Link>
             <p className="text-sm text-primary-foreground/70 font-medium">Pas de carte bancaire requise.</p>
           </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

function BenefitItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="flex gap-6 group">
      <div className="flex-shrink-0 w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
        <p className="text-slate-600 leading-relaxed">{description}</p>
      </div>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-10 bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 border border-slate-100">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-4 text-slate-900">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
  )
}

function TestimonialCard({ content, author, role }: { content: string, author: string, role: string }) {
  return (
    <div className="p-10 bg-white rounded-[2rem] border border-slate-100 shadow-sm relative group">
      <Quote className="w-10 h-10 text-primary/10 absolute top-8 left-8 group-hover:text-primary/20 transition-colors" />
      <div className="relative z-10">
        <p className="text-slate-700 italic text-lg leading-relaxed mb-8">"{content}"</p>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-400">
             {author[0]}
          </div>
          <div>
            <div className="font-bold text-slate-900">{author}</div>
            <div className="text-sm text-slate-500">{role}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PricingCard({ title, price, description, features, popular, buttonText }: { title: string, price: string, description: string, features: string[], popular?: boolean, buttonText: string }) {
  return (
    <div className={`p-10 rounded-[2.5rem] border ${popular ? 'border-primary bg-white shadow-2xl scale-105 z-10' : 'border-slate-100 bg-white'} relative transition-all`}>
      {popular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
          Recommandé
        </div>
      )}
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      <div className="flex items-baseline gap-1 mb-4">
        <span className="text-4xl font-black text-slate-900">{price}€</span>
        <span className="text-slate-500">/mois</span>
      </div>
      <p className="text-sm text-slate-500 mb-8 leading-relaxed">{description}</p>
      
      <ul className="space-y-4 mb-10">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-3 text-slate-700 text-sm">
            <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      
      <Link href="/register">
        <Button variant={popular ? 'primary' : 'outline'} className="w-full h-12 rounded-xl text-base font-bold">
          {buttonText}
        </Button>
      </Link>
    </div>
  )
}
