'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { useState } from 'react';

interface SubscribeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const PRO_FEATURES = [
  'Unlimited searches & snapshots',
  'Advanced insights (quality scores, benchmarks, risk breakdown)',
  'CSV Export (30/month)',
  'Rich PDF Reports (10/month)',
  'Up to 10 campaign lists (100 per list)',
  'Brand advanced analytics',
];

export default function SubscribeModal({ open, onOpenChange }: SubscribeModalProps) {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/checkout', { method: 'POST' });
      const data = await res.json();
      if (data.checkout_url) {
        window.location.href = data.checkout_url;
      }
    } catch {
      alert('Failed to start checkout. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[420px]">
        <DialogHeader>
          <DialogTitle>Upgrade to Infzpop Pro</DialogTitle>
          <DialogDescription>
            Get full access to advanced analytics and exports.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="text-center py-4">
            <span className="text-3xl font-bold">$14.99</span>
            <span className="text-muted-foreground">/month</span>
          </div>

          <ul className="space-y-2">
            {PRO_FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm">
                <Check className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <Button
            className="w-full"
            size="lg"
            onClick={handleCheckout}
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Subscribe Now'}
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            Cancel anytime. Access continues until end of billing period.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
