'use client';

import { useState, useEffect, useCallback } from 'react';
import type { PlanLevel, UserProfile } from '@/types';
import { createClient } from '@/lib/supabase/client';

interface UseUserReturn {
  user: UserProfile | null;
  planLevel: PlanLevel;
  isLoading: boolean;
  signOut: () => Promise<void>;
  refresh: () => Promise<void>;
}

export function useUser(): UseUserReturn {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  const fetchUser = useCallback(async () => {
    try {
      const { data: { user: authUser } } = await supabase.auth.getUser();
      if (!authUser) {
        setUser(null);
        setIsLoading(false);
        return;
      }

      const { data: profile } = await supabase
        .from('users')
        .select('*')
        .eq('id', authUser.id)
        .single();

      if (profile) {
        setUser(profile as UserProfile);
      }
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    fetchUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      fetchUser();
    });

    return () => subscription.unsubscribe();
  }, [fetchUser, supabase.auth]);

  const planLevel: PlanLevel = user
    ? (user.plan_level as PlanLevel) || 'member'
    : 'guest';

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return { user, planLevel, isLoading, signOut, refresh: fetchUser };
}
