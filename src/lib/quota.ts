import type { PlanLevel } from '@/types';
import { QUOTAS } from './constants';
import { createAdminClient } from './supabase/admin';

type QuotaType = 'csv_exports' | 'pdf_exports' | 'detail_unlocks';

export function getQuotaLimit(planLevel: PlanLevel, type: QuotaType): number {
  const limits = QUOTAS[planLevel];
  switch (type) {
    case 'csv_exports':
      return limits.csv_exports_per_month;
    case 'pdf_exports':
      return limits.pdf_exports_per_month;
    case 'detail_unlocks':
      return limits.detail_preview_per_day;
    default:
      return 0;
  }
}

export async function checkQuota(
  userId: string,
  planLevel: PlanLevel,
  type: QuotaType
): Promise<{ allowed: boolean; used: number; limit: number }> {
  const limit = getQuotaLimit(planLevel, type);
  if (limit === 0) return { allowed: false, used: 0, limit: 0 };
  if (limit === Infinity) return { allowed: true, used: 0, limit: Infinity };

  const supabase = createAdminClient();
  const field = `${type}_used`;

  const { data: user } = await supabase
    .from('users')
    .select(field)
    .eq('id', userId)
    .single();

  const used = user ? (user as unknown as Record<string, number>)[field] || 0 : 0;

  return { allowed: used < limit, used, limit };
}

export async function deductQuota(userId: string, type: QuotaType): Promise<boolean> {
  const supabase = createAdminClient();
  const field = `${type}_used`;

  const { error } = await supabase.rpc('increment_field', {
    table_name: 'users',
    field_name: field,
    row_id: userId,
  });

  if (error) {
    // Fallback: direct update
    const { data: user } = await supabase
      .from('users')
      .select(field)
      .eq('id', userId)
      .single();

    if (!user) return false;
    const current = (user as unknown as Record<string, number>)[field] || 0;

    const { error: updateError } = await supabase
      .from('users')
      .update({ [field]: current + 1 })
      .eq('id', userId);

    return !updateError;
  }

  return true;
}

export async function resetMonthlyQuotas(userId: string): Promise<void> {
  const supabase = createAdminClient();

  await supabase
    .from('users')
    .update({
      csv_exports_used: 0,
      pdf_exports_used: 0,
      detail_unlocks_used: 0,
      quota_month_reset_at: new Date(
        new Date().getFullYear(),
        new Date().getMonth() + 1,
        1
      ).toISOString(),
    })
    .eq('id', userId);
}
