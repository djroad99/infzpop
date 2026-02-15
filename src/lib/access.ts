import type { PlanLevel } from '@/types';

interface AccessRules {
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
}

export function getAccessRules(planLevel: PlanLevel): AccessRules {
  switch (planLevel) {
    case 'guest':
      return {
        canViewRanking: true,
        canViewProfileSnapshot: true,
        canExpandProfileDetails: false,
        canViewAdvancedInsights: false,
        canExport: false,
        canViewBrands: true,
        canViewBrandSnapshot: true,
        canExpandBrandDetails: false,
        canViewBrandAdvanced: false,
        canExportBrand: false,
      };
    case 'member':
      return {
        canViewRanking: true,
        canViewProfileSnapshot: true,
        canExpandProfileDetails: true,
        canViewAdvancedInsights: false,
        canExport: false,
        canViewBrands: true,
        canViewBrandSnapshot: true,
        canExpandBrandDetails: true,
        canViewBrandAdvanced: false,
        canExportBrand: false,
      };
    case 'pro':
      return {
        canViewRanking: true,
        canViewProfileSnapshot: true,
        canExpandProfileDetails: true,
        canViewAdvancedInsights: true,
        canExport: true,
        canViewBrands: true,
        canViewBrandSnapshot: true,
        canExpandBrandDetails: true,
        canViewBrandAdvanced: true,
        canExportBrand: true,
      };
  }
}
