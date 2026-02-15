'use client';

import { Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BlurOverlayProps {
  children: React.ReactNode;
  onUnlock?: () => void;
}

export default function BlurOverlay({ children, onUnlock }: BlurOverlayProps) {
  const handleUnlock = () => {
    if (onUnlock) {
      onUnlock();
    } else {
      alert('Upgrade to Infzpop Pro ($14.99/mo) to unlock advanced insights.');
    }
  };

  return (
    <div className="relative">
      <div className="blur-sm pointer-events-none select-none">
        {children}
      </div>
      <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-[2px] rounded-lg">
        <div className="text-center space-y-3">
          <Lock className="h-8 w-8 mx-auto text-muted-foreground" />
          <p className="text-sm font-medium">Pro Feature</p>
          <p className="text-xs text-muted-foreground max-w-[200px]">
            Unlock advanced insights with Infzpop Pro
          </p>
          <Button size="sm" onClick={handleUnlock}>
            Unlock Pro — $14.99/mo
          </Button>
        </div>
      </div>
    </div>
  );
}
