import type { APIRoute } from 'astro';

/** AdSense yayıncı kimliği (ca-pub-…) tanımlıysa ads.txt satırını üretir; değilse boş döner. */
export const GET: APIRoute = () => {
  const client = (import.meta.env.PUBLIC_ADSENSE_CLIENT as string | undefined) || 'ca-pub-2804095767042499';
  const pub = client?.replace(/^ca-/, '');
  return new Response(pub ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n` : '', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
