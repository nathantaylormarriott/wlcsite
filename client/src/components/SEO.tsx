import { useEffect } from "react";

interface SEOProps {
  title?: string;
  description?: string;
  path?: string;
  type?: string;
  image?: string;
}

const SITE_NAME = "Women Leading Change";
const BASE_URL = "https://womenleadingchange.co.uk";
const DEFAULT_DESCRIPTION = "Women Leading Change is a free 25-week leadership development programme for women, run by Saathi House (Registered Charity No. 1114219). Build confidence, develop leadership skills, and create lasting impact in your community.";

export function SEO({ title, description, path = "/", type = "website", image }: SEOProps) {
  const fullTitle = SITE_NAME;
  const fullDescription = description || DEFAULT_DESCRIPTION;
  const fullUrl = `${BASE_URL}${path}`;
  const fullImage = `${BASE_URL}${image || "/og-image.webp"}`;

  useEffect(() => {
    document.title = fullTitle;

    const setMeta = (name: string, content: string, attr = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", fullDescription);
    setMeta("robots", "index, follow");

    setMeta("og:title", fullTitle, "property");
    setMeta("og:description", fullDescription, "property");
    setMeta("og:url", fullUrl, "property");
    setMeta("og:type", type, "property");
    setMeta("og:site_name", SITE_NAME, "property");
    setMeta("og:locale", "en_GB", "property");
    setMeta("og:image", fullImage, "property");

    setMeta("twitter:card", "summary_large_image", "name");
    setMeta("twitter:title", fullTitle, "name");
    setMeta("twitter:description", fullDescription, "name");
    setMeta("twitter:image", fullImage, "name");

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", fullUrl);
  }, [fullTitle, fullDescription, fullUrl, type, fullImage]);

  return null;
}
