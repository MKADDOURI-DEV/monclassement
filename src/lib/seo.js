import { getContent } from "@/content";
import { config } from "@/content/config";
import { LANGS, pageUrl, serviceKeyFromSlug, serviceUrl } from "@/lib/i18n";

const LOCALES = { fr: "fr_MA", en: "en_US", ar: "ar_MA" };

export const absolute = (path) => `${config.brand.siteUrl.replace(/\/$/, "")}${path === "/" ? "/" : path}`;

/** Builds the standard Open Graph + Twitter meta tags for a page. */
export function seoMeta({ title, description, path = "/", image, lang = "fr" }) {
  const url = absolute(path);
  const tags = [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: config.brand.name },
    { property: "og:locale", content: LOCALES[lang] || LOCALES.fr },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];

  const rawImage = image || config.brand.shareImage;
  // Open Graph requires an absolute URL: local paths are prefixed with the site URL.
  const shareImage = rawImage && !/^https?:\/\//.test(rawImage) ? absolute(rawImage) : rawImage;
  if (shareImage) {
    tags.push({ property: "og:image", content: shareImage });
    tags.push({ name: "twitter:image", content: shareImage });
  }

  return tags;
}

/**
 * Full head block for a page: localized title/description, canonical URL
 * and one alternate link per language (plus x-default).
 */
export function pageHead(lang, key, slug) {
  const c = getContent(lang);
  const isService = key === "service";
  const serviceKey = isService ? serviceKeyFromSlug(lang, slug) || slug : null;
  const seo = (isService ? c.seo.service[serviceKey] : c.seo[key]) || c.seo.home;
  const path = isService ? serviceUrl(lang, serviceKey) : pageUrl(lang, key);

  const links = [
    { rel: "canonical", href: absolute(path) },
    ...LANGS.map((item) => ({
      rel: "alternate",
      hrefLang: item.code,
      href: absolute(isService ? serviceUrl(item.code, serviceKey) : pageUrl(item.code, key)),
    })),
    {
      rel: "alternate",
      hrefLang: "x-default",
      href: absolute(isService ? serviceUrl("fr", serviceKey) : pageUrl("fr", key)),
    },
  ];

  const home = key === "home";
  const crumbs = home
    ? []
    : [
        { name: lang === "ar" ? "الرئيسية" : lang === "en" ? "Home" : "Accueil", path: pageUrl(lang, "home") },
        ...(isService ? [{ name: c.seo.services.title, path: pageUrl(lang, "services") }] : []),
        { name: seo.title, path },
      ];

  return {
    meta: seoMeta({
      title: home ? seo.title : `${seo.title} · ${config.brand.name}`,
      description: seo.description,
      path,
      lang,
    }),
    links,
    scripts: crumbs.length ? [jsonLd(breadcrumbLd(crumbs))] : [],
  };
}

/** A JSON-LD <script> entry for a route's head(). */
export const jsonLd = (data) => ({ type: "application/ld+json", children: JSON.stringify(data) });

export const breadcrumbLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absolute(item.path),
  })),
});

/** Organization + WebSite structured data, rendered once on every page (root route). */
export function siteLd() {
  const organization = {
    "@type": "Organization",
    "@id": `${absolute("/")}#organization`,
    name: config.brand.name,
    url: absolute("/"),
    description:
      "Cabinet de conseil en qualité hôtelière au Maroc : audit hôtelier, visite mystère, conformité loi 80-14, plan d'action et formation.",
    areaServed: { "@type": "Country", name: "Maroc" },
    ...(config.contact?.email ? { email: config.contact.email } : {}),
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": `${absolute("/")}#website`,
        url: absolute("/"),
        name: config.brand.name,
        inLanguage: "fr-MA",
        publisher: { "@id": organization["@id"] },
      },
    ],
  };
}

/** Head for the French editorial pages (guides and blog). */
export function contentHead({ title, description, path, article, breadcrumbs = [], faq = [], service = false }) {
  const url = absolute(path);
  const graph = [breadcrumbLd([{ name: "Accueil", path: "/" }, ...breadcrumbs])];
  if (article) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description,
      datePublished: article.date,
      dateModified: article.date,
      inLanguage: "fr-MA",
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: config.brand.name, url: absolute("/") },
      publisher: { "@type": "Organization", name: config.brand.name, url: absolute("/") },
    });
  }
  if (service) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "Service",
      name: title,
      description,
      url,
      areaServed: { "@type": "Country", name: "Maroc" },
      provider: { "@type": "Organization", name: config.brand.name, url: absolute("/") },
    });
  }
  if (faq.length) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }
  const meta = seoMeta({ title, description, path, lang: "fr" });
  if (article) {
    for (const tag of meta) if (tag.property === "og:type") tag.content = "article";
    meta.push({ property: "article:published_time", content: article.date });
  }
  return {
    meta,
    links: [{ rel: "canonical", href: url }],
    scripts: graph.map(jsonLd),
  };
}
