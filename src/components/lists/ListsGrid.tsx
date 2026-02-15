'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, Users } from 'lucide-react';
import { useUser } from '@/hooks/useUser';
import { useAccessControl } from '@/hooks/useAccessControl';
import { createClient } from '@/lib/supabase/client';
import { QUOTAS } from '@/lib/constants';

interface CampaignList {
  id: string;
  list_name: string;
  influencer_ids: string[];
  created_at: string;
}

export default function ListsGrid() {
  const { user, planLevel } = useUser();
  const { isGuest } = useAccessControl();
  const [lists, setLists] = useState<CampaignList[]>([]);
  const [newListName, setNewListName] = useState('');
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const listsLimit = QUOTAS[planLevel]?.lists_limit || 0;

  const loadLists = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('campaign_lists')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (data) setLists(data);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (user) loadLists(); }, [user]);

  const createList = async () => {
    if (!user || !newListName.trim()) return;
    if (lists.length >= listsLimit) {
      alert(`List limit reached (${listsLimit}). ${planLevel !== 'pro' ? 'Upgrade to Pro for more lists.' : ''}`);
      return;
    }

    setLoading(true);
    const { error } = await supabase
      .from('campaign_lists')
      .insert({
        user_id: user.id,
        list_name: newListName.trim(),
        influencer_ids: [],
      });

    if (!error) {
      setNewListName('');
      await loadLists();
    }
    setLoading(false);
  };

  const deleteList = async (id: string) => {
    if (!confirm('Delete this list?')) return;
    await supabase.from('campaign_lists').delete().eq('id', id);
    await loadLists();
  };

  if (isGuest) {
    return (
      <div className="text-center py-12">
        <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <p className="text-muted-foreground mb-2">Sign in to create campaign lists</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          placeholder="New list name..."
          value={newListName}
          onChange={(e) => setNewListName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && createList()}
        />
        <Button onClick={createList} disabled={loading || !newListName.trim()}>
          <Plus className="h-4 w-4 mr-1" />
          Create
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        {lists.length}/{listsLimit} lists used
      </p>

      {lists.length === 0 ? (
        <div className="text-center py-12">
          <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No lists yet. Create your first campaign list above.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {lists.map((list) => (
            <Card key={list.id}>
              <CardHeader className="pb-2 flex-row items-center justify-between">
                <CardTitle className="text-base">{list.list_name}</CardTitle>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteList(list.id)}
                >
                  <Trash2 className="h-4 w-4 text-muted-foreground" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">
                    {list.influencer_ids.length} influencers
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    Created {new Date(list.created_at).toLocaleDateString()}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
