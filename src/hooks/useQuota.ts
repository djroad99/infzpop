'use client';

import { useMemo } from 'react';
import { useUser } from './useUser';
import { QUOTAS } from '@/lib/constants';
import type { QuotaStatus } from '@/types';

export function useQuota() {
  const { user, planLevel } = useUser();

  const quota: QuotaStatus | null = useMemo(() => {
    const limits = QUOTAS[planLevel];
    if (!limits) return null;

    return {
      snapshots: {
        used: 0,
        limit: limits.snapshots_per_day,
      },
      detailUnlocks: {
        used: user?.detail_unlocks_used || 0,
        limit: limits.detail_preview_per_day,
      },
      csvExports: {
        used: user?.csv_exports_used || 0,
        limit: limits.csv_exports_per_month,
      },
      pdfExports: {
        used: user?.pdf_exports_used || 0,
        limit: limits.pdf_exports_per_month,
      },
      lists: {
        used: 0,
        limit: limits.lists_limit,
      },
    };
  }, [user, planLevel]);

  return { quota };
}
