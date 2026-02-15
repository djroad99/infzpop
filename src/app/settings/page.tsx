'use client';

import { useState } from 'react';
import { useUser } from '@/hooks/useUser';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function SettingsPage() {
  const { user, planLevel, signOut } = useUser();
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const handleUpgrade = async () => {
    if (!user) return;
    setCheckoutLoading(true);
    try {
      const res = await fetch('/api/checkout', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Failed to start checkout. Please try again.');
        return;
      }
      if (data.checkout_url) {
        window.location.href = data.checkout_url;
        return;
      }
      alert('Failed to start checkout. Please try again.');
    } catch {
      alert('Failed to start checkout. Please try again.');
    } finally {
      setCheckoutLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight mb-1">Settings</h1>
        <p className="text-muted-foreground text-sm">
          Manage your account and billing
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Account</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Email</span>
            <span className="text-sm">{user?.email || 'Not signed in'}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Plan</span>
            <Badge variant={planLevel === 'pro' ? 'default' : 'secondary'}>
              {planLevel.toUpperCase()}
            </Badge>
          </div>
          {user?.plan_expires_at && (
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Expires</span>
              <span className="text-sm">{new Date(user.plan_expires_at).toLocaleDateString()}</span>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Billing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {planLevel === 'pro' ? (
            <p className="text-sm text-muted-foreground">
              You are subscribed to Infzpop Pro ($14.99/mo).
            </p>
          ) : (
            <>
              <p className="text-sm text-muted-foreground">
                Upgrade to Pro for advanced insights and exports.
              </p>
              <Button
                onClick={handleUpgrade}
                disabled={checkoutLoading}
              >
                {checkoutLoading ? 'Loading...' : 'Upgrade to Pro — $14.99/mo'}
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      {user && (
        <Card>
          <CardContent className="pt-6">
            <Button variant="outline" onClick={signOut}>
              Sign Out
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
