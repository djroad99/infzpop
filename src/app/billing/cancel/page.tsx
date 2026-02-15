'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { XCircle } from 'lucide-react';

export default function BillingCancelPage() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="max-w-md w-full">
        <CardContent className="pt-6 text-center space-y-4">
          <XCircle className="h-12 w-12 text-muted-foreground mx-auto" />
          <h1 className="text-xl font-bold">Checkout Cancelled</h1>
          <p className="text-sm text-muted-foreground">
            No charges were made. You can upgrade anytime.
          </p>
          <Link href="/">
            <Button variant="outline" className="w-full mt-2">Back to Home</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
