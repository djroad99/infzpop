'use client';

import { useUser } from './useUser';
import type { PlanLevel } from '@/types';

interface AccessControlReturn {
  canViewRanking: boolean;
  canViewProfileSnapshot: boolean;
  canExpandProfileDetails: boolean;
  canViewAdvancedInsights: boolean;
  canExport: boolean;
  canViewBrands: boolean;
  canViewBrandSnapshot: boolean;
  canExpandBrandDetails: boolean;
  canViewBrandAdvanced: boolean;
  canExportBrand: boolean;
  planLevel: PlanLevel;
  isGuest: boolean;
  isMember: boolean;
  isPro: boolean;
}

export function useAccessControl(): AccessControlReturn {
  const { planLevel } = useUser();

  const isGuest = planLevel === 'guest';
  const isMember = planLevel === 'member';
  const isPro = planLevel === 'pro';

  return {
    canViewRanking: true,
    canViewProfileSnapshot: true,
    canExpandProfileDetails: isMember || isPro,
    canViewAdvancedInsights: isPro,
    canExport: isPro,
    canViewBrands: true,
    canViewBrandSnapshot: true,
    canExpandBrandDetails: isMember || isPro,
    canViewBrandAdvanced: isPro,
    canExportBrand: isPro,
    planLevel,
    isGuest,
    isMember,
    isPro,
  };
}
