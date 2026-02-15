export type PlanLevel = 'guest' | 'member' | 'pro';

export interface UserProfile {
  id: string;
  email: string;
  plan_level: PlanLevel;
  plan_expires_at: string | null;
  search_quota_daily: number;
  quota_reset_at: string;
  creem_customer_id: string | null;
  creem_subscription_id: string | null;
  csv_exports_used: number;
  pdf_exports_used: number;
  detail_unlocks_used: number;
  quota_month_reset_at: string;
  created_at: string;
}

export interface QuotaStatus {
  snapshots: { used: number; limit: number };
  detailUnlocks: { used: number; limit: number };
  csvExports: { used: number; limit: number };
  pdfExports: { used: number; limit: number };
  lists: { used: number; limit: number };
}

export type ExportFormat = 'csv' | 'pdf';

export type SortDirection = 'asc' | 'desc';
