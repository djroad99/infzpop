'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ListPlus } from 'lucide-react';
import { useUser } from '@/hooks/useUser';
import { createClient } from '@/lib/supabase/client';

interface CampaignList {
  id: string;
  list_name: string;
  influencer_ids: string[];
}

interface AddToListButtonProps {
  username: string;
}

export default function AddToListButton({ username }: AddToListButtonProps) {
  const { user } = useUser();
  const [lists, setLists] = useState<CampaignList[]>([]);
  const [addingId, setAddingId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    const client = createClient();
    client
      .from('campaign_lists')
      .select('id, list_name, influencer_ids')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data }) => setLists(data || []));
  }, [user]);

  const addToList = async (list: CampaignList) => {
    if (!user || list.influencer_ids.includes(username)) return;
    setAddingId(list.id);
    const nextIds = [...list.influencer_ids, username];
    const client = createClient();
    await client
      .from('campaign_lists')
      .update({ influencer_ids: nextIds, updated_at: new Date().toISOString() })
      .eq('id', list.id)
      .eq('user_id', user.id);
    setLists((prev) =>
      prev.map((l) =>
        l.id === list.id ? { ...l, influencer_ids: nextIds } : l
      )
    );
    setAddingId(null);
  };

  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          <ListPlus className="h-4 w-4 mr-2" />
          Add to list
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        {lists.length === 0 ? (
          <DropdownMenuItem disabled>
            No lists. Create one in <a href="/lists" className="underline ml-1">Lists</a>.
          </DropdownMenuItem>
        ) : (
          lists.map((list) => (
            <DropdownMenuItem
              key={list.id}
              disabled={list.influencer_ids.includes(username) || addingId === list.id}
              onClick={() => addToList(list)}
            >
              {list.influencer_ids.includes(username) ? '✓ ' : ''}
              {list.list_name}
              {addingId === list.id ? '...' : ''}
            </DropdownMenuItem>
          ))
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
