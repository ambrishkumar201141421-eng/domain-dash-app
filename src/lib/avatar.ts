import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const AVATAR_BUCKET = "avatars";
export const AVATAR_MAX_BYTES = 5 * 1024 * 1024;
export const AVATAR_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

/** Returns an error message, or null when the file is acceptable. */
export function validateAvatarFile(file: { type: string; size: number }): string | null {
  if (!(AVATAR_TYPES as readonly string[]).includes(file.type))
    return "Please choose a JPG, PNG or WebP image.";
  if (file.size > AVATAR_MAX_BYTES)
    return "That image is larger than 5 MB. Please pick a smaller one.";
  return null;
}

/** Downloads are checked by storage access rules on every request. */
export async function loadAvatar(stored: string | null | undefined): Promise<Blob | string | null> {
  if (!stored) return null;
  if (stored.startsWith("http") || stored.startsWith("/")) return stored;
  const path = stored.replace(`${AVATAR_BUCKET}/`, "");
  const { data, error } = await supabase.storage.from(AVATAR_BUCKET).download(path);
  if (error) throw new Error("Profile photo is unavailable.");
  return data;
}

export const avatarSrcQuery = (stored: string | null | undefined) =>
  queryOptions({
    queryKey: ["avatar-src", stored],
    enabled: Boolean(stored),
    staleTime: 0,
    gcTime: 0,
    queryFn: () => loadAvatar(stored),
  });
