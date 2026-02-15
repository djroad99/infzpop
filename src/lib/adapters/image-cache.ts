import { createAdminClient } from '@/lib/supabase/admin';

const BUCKET_NAME = 'image-cache';

export async function cacheImage(
  sourceUrl: string,
  path: string
): Promise<string | null> {
  try {
    const supabase = createAdminClient();

    // Check if already cached
    const { data: existing } = await supabase.storage
      .from(BUCKET_NAME)
      .createSignedUrl(path, 3600);

    if (existing?.signedUrl) {
      return existing.signedUrl;
    }

    // Fetch and upload
    const response = await fetch(sourceUrl);
    if (!response.ok) return null;

    const blob = await response.blob();
    const buffer = Buffer.from(await blob.arrayBuffer());

    const { error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(path, buffer, {
        contentType: blob.type,
        upsert: true,
      });

    if (error) {
      console.error('Image cache upload error:', error);
      return null;
    }

    const { data: url } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(path);

    return url.publicUrl;
  } catch (err) {
    console.error('Image cache error:', err);
    return null;
  }
}

export function getCachedImagePath(type: 'avatar' | 'post', identifier: string): string {
  return `${type}/${identifier}`;
}
