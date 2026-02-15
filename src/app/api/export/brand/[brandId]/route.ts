import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { checkQuota, deductQuota } from '@/lib/quota';
import { getMockBrand } from '@/lib/brand/extraction';
import { generateBrandCSV } from '@/lib/export/csv';
import type { PlanLevel } from '@/types';

export async function GET(
  req: NextRequest,
  { params }: { params: { brandId: string } }
) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from('users')
      .select('plan_level')
      .eq('id', user.id)
      .single();

    const planLevel = (profile?.plan_level || 'member') as PlanLevel;

    if (planLevel !== 'pro') {
      return NextResponse.json({ error: 'Pro subscription required' }, { status: 403 });
    }

    const format = req.nextUrl.searchParams.get('format') || 'csv';
    const quotaType = format === 'pdf' ? 'pdf_exports' as const : 'csv_exports' as const;

    const quota = await checkQuota(user.id, planLevel, quotaType);
    if (!quota.allowed) {
      return NextResponse.json(
        { error: 'Export quota exceeded', used: quota.used, limit: quota.limit },
        { status: 429 }
      );
    }

    const brand = getMockBrand(params.brandId);
    if (!brand) {
      return NextResponse.json({ error: 'Brand not found' }, { status: 404 });
    }

    await deductQuota(user.id, quotaType);

    if (format === 'csv') {
      const csv = generateBrandCSV(brand);
      return new NextResponse(csv, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="${brand.brand.brand_id}_report.csv"`,
        },
      });
    }

    if (format === 'pdf') {
      const { renderBrandPdf } = await import('@/components/export/pdf/BrandPdfTemplate');
      const pdfBuffer = await renderBrandPdf(brand);

      return new NextResponse(new Uint8Array(pdfBuffer), {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="${brand.brand.brand_id}_report.pdf"`,
        },
      });
    }

    return NextResponse.json({ error: 'Invalid format' }, { status: 400 });
  } catch (error) {
    console.error('Brand export error:', error);
    return NextResponse.json({ error: 'Export failed' }, { status: 500 });
  }
}
