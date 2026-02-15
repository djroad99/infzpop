'use client';

import { Users, FileText, Heart, MessageCircle } from 'lucide-react';
import type { BrandEntry, BrandMetrics, BrandTopCreator, BrandTopPost } from '@/types/brand';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent } from '@/components/ui/card';

interface BrandDetailsProps {
  brand: BrandEntry;
  metrics: BrandMetrics;
  topCreators: BrandTopCreator[];
  topPosts: BrandTopPost[];
}

export default function BrandDetails({
  topCreators,
  topPosts,
}: BrandDetailsProps) {
  return (
    <Accordion type="multiple" defaultValue={['top-creators', 'top-posts']} className="w-full">
      {/* Top Creators Section */}
      <AccordionItem value="top-creators">
        <AccordionTrigger>
          <span className="inline-flex items-center gap-2">
            <Users className="h-4 w-4" />
            Top Creators
          </span>
        </AccordionTrigger>
        <AccordionContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Username</TableHead>
                <TableHead className="text-right">Mentions Count</TableHead>
                <TableHead className="text-right">Avg Engagement</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topCreators.map((creator) => (
                <TableRow key={creator.username}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-full bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground shrink-0">
                        {creator.username.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium">@{creator.username}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {creator.mentions_count}
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {creator.avg_engagement.toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </AccordionContent>
      </AccordionItem>

      {/* Top Posts Section */}
      <AccordionItem value="top-posts">
        <AccordionTrigger>
          <span className="inline-flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Top Posts
          </span>
        </AccordionTrigger>
        <AccordionContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {topPosts.map((post) => (
              <Card key={post.post_id}>
                <CardContent className="p-4 space-y-3">
                  {/* Thumbnail placeholder */}
                  <div className="aspect-square bg-muted rounded-md flex items-center justify-center">
                    <FileText className="h-8 w-8 text-muted-foreground" />
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm font-medium">@{post.username}</p>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {post.caption_snippet}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Heart className="h-3.5 w-3.5" />
                      {post.likes.toLocaleString()}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MessageCircle className="h-3.5 w-3.5" />
                      {post.comments.toLocaleString()}
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    {new Date(post.timestamp).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
