import type { APIRoute } from 'astro';

// Arama ve yapay zekâ tarayıcılarına açık izin. AI asistanlarının (ChatGPT, Gemini, Claude, Perplexity)
// cevaplarında kaynak olarak gösterilebilmek için bu botların siteyi okuyabilmesi gerekir.
const aiBotlari = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'Google-Extended', 'Applebot', 'Applebot-Extended',
  'PerplexityBot', 'Perplexity-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'CCBot', 'meta-externalagent', 'DuckAssistBot', 'MistralAI-User',
];

export const GET: APIRoute = ({ site }) => {
  const kurallar = ['User-agent: *', 'Allow: /', '', ...aiBotlari.flatMap((b) => [`User-agent: ${b}`, 'Allow: /', ''])];
  return new Response(
    `${kurallar.join('\n')}\nSitemap: ${new URL('sitemap-index.xml', site).href}\n# Yapay zekâ ajanları için site özeti: ${new URL('llms.txt', site).href}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
};
