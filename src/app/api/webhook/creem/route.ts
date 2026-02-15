import { NextRequest, NextResponse } from 'next/server';
import { verifyWebhookSignature, handleWebhookEvent } from '@/lib/creem/webhook';

export async function POST(req: NextRequest) {
  try {
    const payload = await req.text();
    const signature = req.headers.get('creem-signature') || '';

    // Verify HMAC-SHA256 signature
    if (!verifyWebhookSignature(payload, signature)) {
      console.error('Invalid webhook signature');
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }

    const event = JSON.parse(payload);

    // Process event (idempotent)
    await handleWebhookEvent(event);

    // Respond 200 to acknowledge delivery
    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error) {
    console.error('Webhook processing error:', error);
    // Still return 200 to prevent retries for parse errors
    return NextResponse.json({ error: 'Processing failed' }, { status: 200 });
  }
}
