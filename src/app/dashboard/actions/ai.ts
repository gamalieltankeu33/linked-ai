'use server'

import OpenAI from 'openai'
import { createClient } from '@/lib/supabase-server'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function generateLinkedInPost(topic: string, tone: string = 'Professionnel') {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error('Utilisateur non connecté')
  }

  if (!topic || topic.length < 3) {
    throw new Error('Le sujet est trop court')
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `Tu es un expert en personal branding et en copywriting spécialisé sur LinkedIn. 
          Ton but est de créer des posts engageants, authentiques et viraux.
          
          TONALITÉ À UTILISER : ${tone}
          
          Règles à suivre :
          1. Utilise une accroche percutante en une seule ligne.
          2. Utilise des paragraphes courts et aérés.
          3. Adapte le ton selon la demande (${tone}).
          4. Ajoute 3 à 5 hashtags pertinents à la fin.
          5. Termine par une question ouverte pour susciter des commentaires.
          6. Ne dépasse pas 1500 caractères.
          7. Écris exclusivement en français.`
        },
        {
          role: "user",
          content: `Génère un post LinkedIn impactant sur le sujet suivant : ${topic}`
        }
      ],
      temperature: 0.7,
    })

    return { content: response.choices[0].message.content }
  } catch (error: any) {
    console.error('Erreur OpenAI:', error)
    return { error: 'Une erreur est survenue lors de la génération. Vérifiez votre clé API ou votre solde.' }
  }
}
