-- Infzpop MVP Initial Schema

-- Users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  plan_level TEXT NOT NULL DEFAULT 'member' CHECK (plan_level IN ('member', 'pro')),
  plan_expires_at TIMESTAMPTZ,
  search_quota_daily INTEGER NOT NULL DEFAULT 10,
  quota_reset_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  creem_customer_id TEXT,
  creem_subscription_id TEXT,
  csv_exports_used INTEGER NOT NULL DEFAULT 0,
  pdf_exports_used INTEGER NOT NULL DEFAULT 0,
  detail_unlocks_used INTEGER NOT NULL DEFAULT 0,
  quota_month_reset_at TIMESTAMPTZ NOT NULL DEFAULT DATE_TRUNC('month', NOW()) + INTERVAL '1 month',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-create user profile on auth signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email)
  VALUES (NEW.id, NEW.email);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Influencer Cache
CREATE TABLE IF NOT EXISTS public.influencer_cache (
  username TEXT PRIMARY KEY,
  profile_data_json JSONB NOT NULL,
  last_updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_influencer_cache_updated ON public.influencer_cache(last_updated_at);

-- Campaign Lists
CREATE TABLE IF NOT EXISTS public.campaign_lists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  list_name TEXT NOT NULL,
  influencer_ids TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_campaign_lists_user ON public.campaign_lists(user_id);

-- Payment Transactions
CREATE TABLE IF NOT EXISTS public.payment_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL DEFAULT 'creem',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
  amount NUMERIC(10, 2) NOT NULL,
  currency TEXT NOT NULL DEFAULT 'USD',
  provider_tx_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_payment_tx_user ON public.payment_transactions(user_id);
CREATE INDEX idx_payment_tx_provider ON public.payment_transactions(provider_tx_id);

-- Brand Dictionary
CREATE TABLE IF NOT EXISTS public.brand_dictionary (
  brand_id TEXT PRIMARY KEY,
  brand_name TEXT NOT NULL,
  category TEXT NOT NULL,
  handles TEXT[] NOT NULL DEFAULT '{}',
  hashtags TEXT[] NOT NULL DEFAULT '{}',
  logo_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS Policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaign_lists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.influencer_cache ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.brand_dictionary ENABLE ROW LEVEL SECURITY;

-- Users: read own profile
CREATE POLICY "Users can read own profile"
  ON public.users FOR SELECT
  USING (auth.uid() = id);

-- Users: update own profile (limited fields)
CREATE POLICY "Users can update own profile"
  ON public.users FOR UPDATE
  USING (auth.uid() = id);

-- Campaign Lists: CRUD own lists
CREATE POLICY "Users can manage own lists"
  ON public.campaign_lists FOR ALL
  USING (auth.uid() = user_id);

-- Payment Transactions: read own
CREATE POLICY "Users can read own transactions"
  ON public.payment_transactions FOR SELECT
  USING (auth.uid() = user_id);

-- Influencer Cache: public read
CREATE POLICY "Anyone can read influencer cache"
  ON public.influencer_cache FOR SELECT
  TO authenticated, anon
  USING (true);

-- Brand Dictionary: public read
CREATE POLICY "Anyone can read brand dictionary"
  ON public.brand_dictionary FOR SELECT
  TO authenticated, anon
  USING (true);
