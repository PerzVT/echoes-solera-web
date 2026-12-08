const MEDIA_PREFIX = "/media/";

function normalizedBase(raw: string | undefined): string {
  return (raw ?? "").trim().replace(/\/+$/, "");
}

export function mediaUrl(path: string, base = process.env.NEXT_PUBLIC_MEDIA_BASE_URL): string {
  if (!path.startsWith(MEDIA_PREFIX)) {
    throw new Error(`Media paths must start with ${MEDIA_PREFIX}: ${path}`);
  }
  const origin = normalizedBase(base);
  return origin ? `${origin}${path}` : path;
}
