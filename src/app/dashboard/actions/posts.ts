'use server'

import { createClient } from '@/lib/supabase-server'
import { revalidatePath } from 'next/cache'

export async function savePost(topic: string, content: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'Utilisateur non connecté' }
  }

  const { data, error } = await supabase
    .from('posts')
    .insert([
      {
        user_id: user.id,
        topic,
        content,
      },
    ])
    .select()

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/dashboard/history')
  return { data }
}

export async function getPostHistory() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'Utilisateur non connecté', data: [] }
  }

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return { error: error.message, data: [] }
  }

  return { data }
}
