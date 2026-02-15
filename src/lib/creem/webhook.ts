import { createHmac, timingSafeEqual } from 'crypto';
import { createAdminClient } from '@/lib/supabase/admin';
import type { CreemWebhookEvent } from '@/types/payment';

export function verifyWebhookSignature(
  payload: string,
  signature: string
): boolean {
  const secret = process.env.CREEM_WEBHOOK_SECRET;
  if (!secret || !signature) return false;

  const expected = createHmac('sha256', secret).update(payload).digest('hex');

  try {
    return timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expected)
    );
  } catch {
    return false;
  }
}

export async function handleWebhookEvent(event: CreemWebhookEvent): Promise<void> {
  const { type, data } = event;

  switch (type) {
    case 'checkout.completed':
      await onGrantAccess(data);
      break;
    case 'subscription.expired':
    case 'subscription.paused':
      await onRevokeAccess(data);
      break;
    case 'subscription.trialing':
      // No trial in MVP, but handle gracefully
      break;
    default:
      console.log(`Unhandled webhook event: ${type}`);
  }
}

async function onGrantAccess(data: CreemWebhookEvent['data']): Promise<void> {
  const supabase = createAdminClient();
  const userId = data.metadata?.referenceId;

  if (!userId) {
    console.error('No referenceId in webhook metadata');
    return;
  }

  const updateData: Record<string, unknown> = {
    plan_level: 'pro',
    creem_customer_id: data.customer_id,
    creem_subscription_id: data.subscription_id || null,
  };

  if (data.current_period_end) {
    updateData.plan_expires_at = data.current_period_end;
  }

  const { error } = await supabase
    .from('users')
    .update(updateData)
    .eq('id', userId);

  if (error) {
    console.error('Failed to grant access:', error);
    throw error;
  }

  // Log transaction
  await supabase.from('payment_transactions').insert({
    user_id: userId,
    provider: 'creem',
    status: 'completed',
    amount: 14.99,
    currency: 'USD',
    provider_tx_id: data.id,
  });
}

async function onRevokeAccess(data: CreemWebhookEvent['data']): Promise<void> {
  const supabase = createAdminClient();
  const userId = data.metadata?.referenceId;

  if (!userId) {
    console.error('No referenceId in webhook metadata');
    return;
  }

  // cancel_at_period_end: keep access until plan_expires_at
  // The plan_expires_at was set during grant; after that date, access reverts
  const { error } = await supabase
    .from('users')
    .update({ plan_level: 'member' })
    .eq('id', userId);

  if (error) {
    console.error('Failed to revoke access:', error);
    throw error;
  }
}
