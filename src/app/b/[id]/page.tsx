'use client';

import { useParams } from 'next/navigation';
import BrandSnapshot from '@/components/brand/BrandSnapshot';
import BrandDetails from '@/components/brand/BrandDetails';
import BrandAdvancedInsights from '@/components/brand/BrandAdvancedInsights';
import BrandExportButtons from '@/components/brand/BrandExportButtons';
import { useAccessControl } from '@/hooks/useAccessControl';
import { getMockBrand } from '@/lib/brand/extraction';

export default function BrandProfilePage() {
  const params = useParams();
  const id = params.id as string;
  const { canExpandBrandDetails, canViewBrandAdvanced, canExportBrand, isGuest } = useAccessControl();
  const data = getMockBrand(id);

  if (!data) {
    return <div className="py-12 text-center text-muted-foreground">Brand not found</div>;
  }

  return (
    <div className="space-y-6">
      <BrandSnapshot brand={data.brand} metrics={data.metrics} />

      {canExpandBrandDetails ? (
        <>
          <BrandDetails brand={data.brand} metrics={data.metrics} topCreators={data.top_creators} topPosts={data.top_posts} />
          <BrandAdvancedInsights
            brand={data.brand}
            metrics={data.metrics}
            unlocked={canViewBrandAdvanced}
          />
          <BrandExportButtons brandId={id} canExport={canExportBrand} />
        </>
      ) : (
        <div className="text-center py-8">
          <p className="text-muted-foreground mb-3">
            {isGuest ? 'Sign in to view brand details' : 'Upgrade to Pro for full access'}
          </p>
        </div>
      )}
    </div>
  );
}
