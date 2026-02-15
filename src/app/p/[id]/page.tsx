'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import ProfileSnapshot from '@/components/profile/ProfileSnapshot';
import ProfileDetails from '@/components/profile/ProfileDetails';
import AdvancedInsights from '@/components/profile/AdvancedInsights';
import ExportButtons from '@/components/profile/ExportButtons';
import AddToListButton from '@/components/profile/AddToListButton';
import { useAccessControl } from '@/hooks/useAccessControl';
import type { InfluencerCacheEntry } from '@/types/influencer';

export default function ProfilePage() {
  const params = useParams();
  const id = (params.id as string)?.replace('@', '').trim() || '';
  const { canExpandProfileDetails, canViewAdvancedInsights, canExport, isGuest } = useAccessControl();
  const [data, setData] = useState<InfluencerCacheEntry | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setData(null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetch(`/api/profile/${encodeURIComponent(id)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((d: InfluencerCacheEntry | null) => {
        if (!cancelled) setData(d);
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [id]);

  if (loading) {
    return <div className="py-12 text-center text-muted-foreground">Loading profile...</div>;
  }
  if (!data) {
    return <div className="py-12 text-center text-muted-foreground">Profile not found</div>;
  }

  return (
    <div className="space-y-6">
      <ProfileSnapshot profile={data.profile} metrics={data.metrics} />
      <AddToListButton username={id} />

      {canExpandProfileDetails ? (
        <>
          <ProfileDetails profile={data.profile} metrics={data.metrics} posts={data.recent_posts} />
          <AdvancedInsights
            profile={data.profile}
            metrics={data.metrics}
            unlocked={canViewAdvancedInsights}
          />
          <ExportButtons profileId={id} canExport={canExport} />
        </>
      ) : (
        <div className="text-center py-8">
          <p className="text-muted-foreground mb-3">
            {isGuest ? 'Sign in to view detailed analytics' : 'Upgrade to Pro for full access'}
          </p>
        </div>
      )}
    </div>
  );
}
