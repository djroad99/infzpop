export interface PaymentTransaction {
  id: string;
  user_id: string;
  provider: 'creem';
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  amount: number;
  currency: string;
  provider_tx_id: string;
  created_at: string;
}

export interface CreemCheckoutRequest {
  product_id: string;
  success_url: string;
  cancel_url?: string;
  metadata?: {
    referenceId: string;
    [key: string]: string;
  };
  customer?: {
    email: string;
  };
}

export interface CreemCheckoutResponse {
  checkout_url: string;
  checkout_id: string;
}

export interface CreemWebhookEvent {
  type: string;
  data: {
    id: string;
    customer_id: string;
    subscription_id?: string;
    product_id?: string;
    status?: string;
    current_period_end?: string;
    metadata?: {
      referenceId?: string;
      [key: string]: string | undefined;
    };
  };
}
