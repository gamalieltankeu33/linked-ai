import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { stripe } from '@/lib/stripe';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

// Initialize Supabase Admin client (needed to bypass RLS for background updates)
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // You will need to add this to .env.local
);

export async function POST(req: Request) {
  const body = await req.text();
  const signature = (await headers()).get('Stripe-Signature') as string;

  if (!stripe) {
    return new NextResponse('Stripe not configured', { status: 500 });
  }

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error: any) {
    return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
  }

  const session = event.data.object as any;

  if (event.type === 'checkout.session.completed') {
    if (!stripe) {
      return new NextResponse('Stripe not configured', { status: 500 });
    }

    const userId = session.metadata.userId;
    const priceId = session.line_items?.data[0]?.price.id || session.amount_total === 900 ? process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_BASIC : process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_PRO;
    
    // Determine the plan based on price ID
    let plan = 'free';
    if (session.amount_total === 900) plan = 'basic';
    if (session.amount_total === 2900) plan = 'pro';

    // Update the user's profile in Supabase
    const { error } = await supabaseAdmin
      .from('profiles')
      .update({ plan, updated_at: new Date().toISOString() })
      .eq('id', userId);

    if (error) {
      console.error('Error updating user profile:', error);
      return new NextResponse('Error updating user profile', { status: 500 });
    }
  }

  return new NextResponse('Webhook received', { status: 200 });
}
