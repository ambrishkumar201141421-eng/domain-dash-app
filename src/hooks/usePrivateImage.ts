import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSession } from "@/hooks/useSession";

/** Private images are authenticated downloads, never reusable bearer links. */
export function usePrivateImage(
  key: string,
  stored: string | null | undefined,
  load: () => Promise<Blob | string | null>,
) {
  const { user } = useSession();
  const viewerId = user?.id;
  const viewerEmail = user?.email;
  const isPublic = Boolean(stored?.startsWith("/") || stored?.startsWith("http"));
  const { data, isLoading, isError } = useQuery({
    queryKey: [key, stored, viewerId, viewerEmail],
    queryFn: load,
    enabled: Boolean(stored) && (isPublic || Boolean(viewerId)),
    staleTime: 0,
    gcTime: 0,
    retry: false,
    refetchOnMount: "always",
    refetchOnWindowFocus: "always",
  });
  const [object, setObject] = useState<{ blob: Blob; url: string } | null>(null);
  useEffect(() => {
    if (!(data instanceof Blob) || isError || (!viewerId && !isPublic)) return;
    const url = URL.createObjectURL(data);
    setObject({ blob: data, url });
    return () => URL.revokeObjectURL(url);
  }, [data, isError, viewerId, viewerEmail, isPublic]);

  const src =
    isError || (!isPublic && !viewerId)
      ? null
      : typeof data === "string"
        ? data
        : object && object.blob === data
          ? object.url
          : null;
  return { src, isLoading };
}
