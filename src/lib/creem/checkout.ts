import { CREEM_BASE_URL, CREEM_PRODUCT_PRO_ID } from '@/lib/constants';
import type { CreemCheckoutRequest, CreemCheckoutResponse } from '@/types/payment';

export async function createCheckoutSession(
  userId: string,
  email: string
): Promise<CreemCheckoutResponse> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

  const body: CreemCheckoutRequest = {
    product_id: CREEM_PRODUCT_PRO_ID,
    success_url: `${baseUrl}/billing/success`,
    cancel_url: `${baseUrl}/billing/cancel`,
    metadata: {
      referenceId: userId,
    },
    customer: {
      email,
    },
  };

  const res = await fetch(`${CREEM_BASE_URL}/v1/checkouts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.CREEM_API_KEY || '',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`Creem checkout failed: ${res.status} ${error}`);
  }

  return res.json();
}
