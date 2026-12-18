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
  const isPublic = Boolean(stored?.startsWith("/") || stored?.startsWith("http"));
  const { data, isLoading, isError } = useQuery({
    queryKey: [key, stored, user?.id, user?.email],
    queryFn: load,
    enabled: Boolean(stored) && (isPublic || Boolean(user)),
    staleTime: 0,
    gcTime: 0,
    retry: false,
    refetchOnMount: "always",
    refetchOnWindowFocus: "always",
  });
  const [object, setObject] = useState<{ blob: Blob; url: string } | null>(null);
  useEffect(() => {
    if (!(data instanceof Blob) || isError || (!user && !isPublic)) return;
    const url = URL.createObjectURL(data);
    setObject({ blob: data, url });
    return () => URL.revokeObjectURL(url);
  }, [data, isError, user?.id, user?.email, isPublic]);

  const src = isError || (!isPublic && !user)
    ? null
    : typeof data === "string"
      ? data
      : object && object.blob === data ? object.url : null;
  return { src, isLoading };
}