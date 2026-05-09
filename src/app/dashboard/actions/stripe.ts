'use server'

import { stripe } from '@/lib/stripe'
import { createClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'

export async function createCheckoutSession(priceId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Utilisateur non connecté')
  }

  if (!stripe) {
    throw new Error('Stripe n\'est pas configuré. Veuillez ajouter les clés API.')
  }

  const session = await stripe.checkout.sessions.create({
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    mode: 'subscription',
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?canceled=true`,
    customer_email: user.email,
    metadata: {
      userId: user.id,
    },
  })

  if (!session.url) {
    throw new Error('Erreur lors de la création de la session de paiement')
  }

  redirect(session.url)
}
