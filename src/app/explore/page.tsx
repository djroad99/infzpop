'use client';

import { CATEGORIES } from '@/lib/constants';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function ExplorePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight mb-1">Explore</h1>
        <p className="text-muted-foreground text-sm">
          Discover influencers by category
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {CATEGORIES.map((cat) => (
          <Link key={cat} href={`/ranking?category=${cat}`}>
            <Card className="hover:bg-accent transition-colors cursor-pointer">
              <CardHeader className="pb-2">
                <CardTitle className="text-base capitalize">{cat}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Browse top {cat} influencers
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
