import { useEffect } from 'react';
import { resolveAbsoluteImageUrl } from './imageUrl.ts';
import { trackPageView } from './analytics.ts';
import {
  detectPathnameLanguage,
  stripLocalePrefix,
  withEnPrefix,
  withLocalePrefix,
  withZhPrefix,
} from './localeUtils.ts';
import { tx } from './localeUtils.ts';

const SITE_ORIGIN = 'https://yeutrongcay.com';
let lastTrackedPathname = '';

function upsertHreflang(hreflang: string, href: string): void {
  const selector = `link[rel="alternate"][hreflang="${hreflang}"]`;
  let el = document.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.rel = 'alternate';
    el.hreflang = hreflang;
    document.head.appendChild(el);
  }
  el.href = href;
}

interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  jsonLdSchemas?: Record<string, any>[];
}

export function useSEO({
  title,
  description,
  keywords,
  canonicalUrl = typeof window !== 'undefined' ? window.location.href : `${SITE_ORIGIN}/`,
  ogImage = `${SITE_ORIGIN}/logo.jpg`,
  ogType = 'website',
  publishedTime,
  modifiedTime,
  jsonLdSchemas = [],
}: SEOProps) {
  useEffect(() => {
    const activeLang =
      typeof window !== 'undefined' ? detectPathnameLanguage(window.location.pathname) : 'vi';

    // 1. Title & GA4 SPA Page View (đảm bảo gửi sau khi document.title đã cập nhật chính xác)
    document.title = title;
    if (typeof window !== 'undefined' && activeLang !== 'zh') {
      const currentPath = window.location.pathname;
      if (currentPath !== lastTrackedPathname) {
        lastTrackedPathname = currentPath;
        trackPageView(currentPath, title);
      }
    }

    // Helper cập nhật hoặc tạo thẻ meta
    const setMetaTag = (attrName: string, attrVal: string, content: string) => {
      let element = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Standard SEO Meta
    setMetaTag('name', 'description', description);
    if (keywords && keywords.length > 0) {
      setMetaTag('name', 'keywords', keywords.join(', '));
    }

    // 3. Canonical & hreflang (vi / en / zh-Hans / x-default)
    let rawPath = typeof window !== 'undefined' ? window.location.pathname : '/';
    try {
      const parsed = new URL(canonicalUrl, SITE_ORIGIN);
      if (parsed.pathname) rawPath = parsed.pathname;
    } catch {
      // Fallback to window.location.pathname
    }
    const baseRoute = stripLocalePrefix(rawPath);
    const localizedCanonical = `${SITE_ORIGIN}${withLocalePrefix(baseRoute, activeLang)}`;

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', localizedCanonical);

    upsertHreflang('vi', `${SITE_ORIGIN}${baseRoute}`);
    upsertHreflang('en', `${SITE_ORIGIN}${withEnPrefix(baseRoute)}`);
    upsertHreflang('zh-Hans', `${SITE_ORIGIN}${withZhPrefix(baseRoute)}`);
    upsertHreflang('x-default', `${SITE_ORIGIN}${baseRoute}`);

    const resolvedOgImage = resolveAbsoluteImageUrl(ogImage);
    const ogLocale = activeLang === 'zh' ? 'zh_CN' : tx({ vi: "vi_VN", en: "en_US", zh: "en_US" });
    const siteName =
      activeLang === 'zh' ? 'YeuTrongCay' : tx({ vi: "Yêu Trồng Cây", en: "Yeu Trong Cay", zh: "YeuTrongCay" });

    // 4. OpenGraph Tags
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', localizedCanonical);
    setMetaTag('property', 'og:image', resolvedOgImage);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:site_name', siteName);
    setMetaTag('property', 'og:locale', ogLocale);

    // 5. Article Specific Dates (cho GEO & Google News/Discover)
    if (ogType === 'article') {
      if (publishedTime) setMetaTag('property', 'article:published_time', publishedTime);
      if (modifiedTime) setMetaTag('property', 'article:modified_time', modifiedTime);
      setMetaTag('property', 'article:publisher', SITE_ORIGIN);
    }

    // 6. Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', resolvedOgImage);

    // 7. Dynamic JSON-LD Structured Data (AEO & GEO Powerhouse)
    const injectedScriptIds: string[] = [];

    // Xóa các script json-ld động cũ nếu có
    document.querySelectorAll('script[data-dynamic-seo="true"]').forEach((el) => el.remove());

    jsonLdSchemas.forEach((schema, idx) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-dynamic-seo', 'true');
      script.id = `dynamic-jsonld-${idx}`;
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
      injectedScriptIds.push(script.id);
    });

    return () => {
      // Dọn dẹp script khi unmount
      injectedScriptIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.remove();
      });
    };
  }, [title, description, canonicalUrl, ogImage, ogType, publishedTime, modifiedTime, keywords, jsonLdSchemas]);
}
