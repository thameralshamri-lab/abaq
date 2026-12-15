import { site } from "../site.config";
import { siteText, type Lang } from "../i18n";

// التاريخ حسب اللغة: «٥ ديسمبر ٢٠٢٦» أو «5 December 2026»
export function formatDate(date: Date, lang: Lang = "ar"): string {
  return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "ar-SA-u-ca-gregory", { dateStyle: "long" }).format(date);
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: new URL(item.path, site.url).href,
    })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function articleLd(opts: {
  title: string;
  description: string;
  path: string;
  published: Date;
  updated?: Date;
  lang?: Lang;
}) {
  const name = siteText(opts.lang ?? "ar").name;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    inLanguage: opts.lang ?? "ar",
    datePublished: opts.published.toISOString(),
    dateModified: (opts.updated ?? opts.published).toISOString(),
    mainEntityOfPage: new URL(opts.path, site.url).href,
    author: { "@type": "Organization", name, url: site.url },
    publisher: { "@type": "Organization", name, url: site.url },
  };
}
