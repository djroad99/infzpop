'use client';

import { Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { useUser } from '@/hooks/useUser';

function BillingSuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { refresh } = useUser();
  const checkoutId = searchParams.get('checkout_id');

  useEffect(() => {
    refresh();
    router.refresh();
  }, [refresh, router]);

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="max-w-md w-full">
        <CardContent className="pt-6 text-center space-y-4">
          <CheckCircle className="h-12 w-12 text-green-500 mx-auto" />
          <h1 className="text-xl font-bold">Welcome to Infzpop Pro!</h1>
          <p className="text-sm text-muted-foreground">
            Your subscription is now active. Enjoy unlimited access to advanced insights and exports.
          </p>
          {checkoutId && (
            <p className="text-xs text-muted-foreground">
              Checkout ID: {checkoutId}
            </p>
          )}
          <Link href="/">
            <Button className="w-full mt-2">Go to Home</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}

export default function BillingSuccessPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[60vh] text-muted-foreground">
        Loading...
      </div>
    }>
      <BillingSuccessContent />
    </Suspense>
  );
}
