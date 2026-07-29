// Per-route SEO overrides injected into the server-rendered index.html so
// that social crawlers (Facebook, Twitter/X, LinkedIn, iMessage, etc.) — which
// generally do NOT execute client-side JS — see the correct title, description,
// and share image for each page, not just the site-wide default.
//
// client/src/components/SEO.tsx performs the equivalent update client-side
// for the browser tab (document.title, canonical link, etc.) after hydration;
// keep the two in sync when adding a new page that needs a custom share image.

const SITE_NAME = "Women Leading Change";
const BASE_URL = "https://womenleadingchange.co.uk";
const DEFAULT_DESCRIPTION =
  "Women Leading Change is a free 25-week leadership development programme for women, run by Saathi House (Registered Charity No. 1114219). Build confidence, develop leadership skills, and create lasting impact in your community.";

interface RouteMeta {
  title: string;
  description: string;
  image: string;
}

const ROUTE_META: Record<string, RouteMeta> = {
  "/campaigns/sen-support": {
    title: "SEN Support for Parents — Women Leading Change",
    description:
      "A campaign by Nazia Shabir helping parents understand SEN support, EHCPs, and how to advocate for their child from the very start of their education journey.",
    image: "/og-sen-support.jpg",
  },
  "/campaigns/mums-connect": {
    title: "Mums Connect — Women Leading Change",
    description:
      "A safe and welcoming space run by mothers, for mothers. Mums Connect improves the wellbeing of local mothers through therapeutic activities and meaningful social connections.",
    image: "/og-mums-connect.jpg",
  },
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function replaceMetaContent(html: string, matcher: RegExp, content: string): string {
  return html.replace(matcher, (tag) => tag.replace(/content="[^"]*"/, `content="${escapeHtml(content)}"`));
}

export function injectRouteMeta(html: string, urlPath: string): string {
  const cleanPath = urlPath.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  const meta = ROUTE_META[cleanPath];
  if (!meta) return html;

  const fullUrl = `${BASE_URL}${cleanPath}`;
  const fullImage = `${BASE_URL}${meta.image}`;

  let result = html;
  result = result.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
  result = replaceMetaContent(result, /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/, meta.description);
  result = replaceMetaContent(result, /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/, meta.title);
  result = replaceMetaContent(result, /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/, meta.description);
  result = replaceMetaContent(result, /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/, fullUrl);
  result = replaceMetaContent(result, /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/, fullImage);
  result = result.replace(/<meta\s+property="og:image:type"\s+content="[^"]*"\s*\/?>/, `<meta property="og:image:type" content="image/jpeg" />`);
  result = replaceMetaContent(result, /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/, meta.title);
  result = replaceMetaContent(result, /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/, meta.description);
  result = replaceMetaContent(result, /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/, fullImage);

  return result;
}
