// Link previews for articles (LinkedIn, WhatsApp, X, Facebook, Telegram,
// Slack, …). Netlify Edge Function, same idea as middleware.mjs (which is
// Vercel-only and never runs on Netlify).
//
// - Runs on /article.html?id=… (and the pretty URL /article?id=…).
// - Only preview bots get a modified page. Everyone else gets the static
//   article.html untouched: the function returns before doing anything.
// - Reads the article with the site's public anon key (the same one the
//   pages use). Only published articles (status = 'submitted', which is
//   also the only status Supabase's row-level security shows the anon key)
//   are used. Drafts, removed or unknown ids keep article.html's built-in
//   generic Reedefined preview, so no title ever leaks.
// - Any error (Supabase down or slow, unexpected data) returns the page as
//   it is. Never an error page.
// - Bot responses are cached for 5 minutes, keyed per user agent so a
//   cached bot page can never be served to a normal visitor.

const SUPABASE_URL = 'https://gseuejqqwkdjkhxfxxwy.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_0Nmw1mwGx__b_jJHLHBDKg__1OAsRuy';
const SITE = 'https://reedefined.app';
const DEFAULT_IMAGE = `${SITE}/images/og-image.jpg?v=2`;
const DEFAULT_DESCRIPTION = 'A personalised digital magazine. Follow the writers, critics and creators whose taste you trust. Every month, your own issue.';
const MAX_DESCRIPTION = 200;
const CACHE_SECONDS = 300;

const PREVIEW_BOTS = /LinkedInBot|facebookexternalhit|Facebot|meta-externalagent|Twitterbot|WhatsApp|TelegramBot|Slackbot|Slack-ImgProxy|Discordbot|Googlebot|Google-InspectionTool|bingbot|Applebot|Pinterest|redditbot|SkypeUriPreview|vkShare|Embedly|Iframely|Mastodon|Bluesky|Cardyb|W3C_Validator/i;

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Plain one-line text: drops the editor's [label](https://…) link syntax
// and collapses whitespace
function plainText(value) {
  return String(value ?? '')
    .replace(/\[([^\[\]]+)\]\((https?:\/\/[^\s()]+)\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

// Cut long text at a word boundary, about `max` characters, with an ellipsis
function truncate(text, max) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return (space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,.;:–—-]+$/, '') + '…';
}

function firstPhoto(photos) {
  try {
    const list = typeof photos === 'string' ? JSON.parse(photos || '[]') : photos;
    const url = Array.isArray(list) && list[0] && list[0].url;
    return typeof url === 'string' && /^https:\/\//i.test(url) ? url : '';
  } catch (e) {
    return '';
  }
}

async function fetchPublishedArticle(id) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/contributions?id=eq.${id}&status=eq.submitted&select=id,title,tagline,body,photos&limit=1`,
    {
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
      signal: AbortSignal.timeout(3000),
    }
  );
  if (!res.ok) return null;
  const rows = await res.json();
  return Array.isArray(rows) && rows[0] ? rows[0] : null;
}

function previewBlock(article, id) {
  const articleTitle = plainText(article.title) || 'Untitled';
  const title = `${articleTitle} — Reedefined`;
  const description = truncate(plainText(article.tagline) || plainText(article.body) || DEFAULT_DESCRIPTION, MAX_DESCRIPTION);
  const photo = firstPhoto(article.photos);
  const image = photo || DEFAULT_IMAGE;
  const url = `${SITE}/article.html?id=${id}`;
  const e = escapeHtml;
  return {
    title,
    html: `<!-- share-preview:start (article ${e(id)}, filled by netlify/edge-functions/article-preview.js) -->
<meta name="description" content="${e(description)}">
<meta property="og:site_name" content="Reedefined">
<meta property="og:type" content="article">
<meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(description)}">
<meta property="og:image" content="${e(image)}">
${photo ? '' : '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'}<meta property="og:image:alt" content="${e(articleTitle)}">
<meta property="og:url" content="${e(url)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${e(title)}">
<meta name="twitter:description" content="${e(description)}">
<meta name="twitter:image" content="${e(image)}">
<link rel="canonical" href="${e(url)}">
<!-- share-preview:end -->`,
  };
}

export default async function articlePreview(request, context) {
  // Normal visitors (and anything that isn't a plain GET): untouched page
  if (request.method !== 'GET') return;
  if (!PREVIEW_BOTS.test(request.headers.get('user-agent') || '')) return;

  const id = new URL(request.url).searchParams.get('id') || '';
  if (!/^\d{1,18}$/.test(id)) return;

  let article;
  try {
    article = await fetchPublishedArticle(id);
  } catch (e) {
    return; // Supabase unreachable or too slow
  }
  if (!article) return; // draft, removed or unknown: keep the generic preview

  const response = await context.next();
  const type = response.headers.get('content-type') || '';
  if (response.status !== 200 || !type.includes('text/html')) return response;

  const original = await response.text();
  let html = original;
  try {
    const block = previewBlock(article, id);
    const marked = /<!-- share-preview:start[\s\S]*?<!-- share-preview:end -->/;
    html = marked.test(html) ? html.replace(marked, () => block.html) : html.replace('</head>', () => `${block.html}\n</head>`);
    html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(block.title)}</title>`);
  } catch (e) {
    html = original;
  }

  const headers = new Headers(response.headers);
  headers.delete('content-length');
  headers.set('content-type', 'text/html; charset=utf-8');
  headers.set('cache-control', `public, max-age=${CACHE_SECONDS}`);
  headers.set('netlify-cdn-cache-control', `public, durable, max-age=${CACHE_SECONDS}, stale-while-revalidate=60`);
  headers.set('netlify-vary', 'header=User-Agent');
  headers.set('vary', 'User-Agent');
  return new Response(html, { status: 200, headers });
}

export const config = {
  path: ['/article.html', '/article'],
  cache: 'manual',
};
