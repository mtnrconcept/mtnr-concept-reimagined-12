import { editorialPages } from "@/content/studio-pages";
import { studioEmail } from "@/lib/studio-brand";
import { serviceOffer, studioOffers, type StudioOffer } from "@/lib/studio-pricing";

// Change this one origin when the production site moves to its own domain.
export const siteOrigin = "https://mtnr-concept-reimagined-12.vercel.app";
export const SITE_URL = siteOrigin;
export const contentPublishedAt = "2026-12-06";
export const socialImage = `${siteOrigin}/media/mtnr-social-card.png`;

const basePages: Record<string, { title: string; description: string; name: string }> = {
  "/": {
    title: "Studio d’enregistrement à Genève | MTNR Studio",
    description: "MTNR, studio d’enregistrement à Genève pour les artistes de Suisse et de France voisine. Enregistrement, mixage, mastering et production. Prépare ta session.",
    name: "MTNR Studio",
  },
  "/what-we-do": {
    title: "Le studio : enregistrement, mixage et production | MTNR",
    description: "Découvre la Cave et les prestations de MTNR : prise de voix, mixage, mastering et production musicale. Un accompagnement adapté à ton projet et à ton son.",
    name: "Le studio",
  },
  "/artists": {
    title: "Les artistes de la Cave et leurs univers | MTNR Studio",
    description: "Rencontre les voix de la Cave : U.D Sensei, Mairo, Nevzed et Aray. Découvre le collectif, ses univers musicaux et la vidéothèque de MTNR Studio.",
    name: "Les artistes",
  },
  "/contact": {
    title: "Contacter MTNR Studio | Projet musical Genève–France",
    description: "Un enregistrement, un mixage ou une collaboration en tête ? Écris à MTNR Studio pour discuter de ton projet, de tes attentes et des modalités d’une session.",
    name: "Contact",
  },
  "/book": {
    title: "Préparer une session en studio et demander un devis | MTNR",
    description: "Présente ton projet à MTNR : prestation, durée envisagée, morceaux et références. Prépare ta demande par e-mail, puis confirme les modalités avec le studio.",
    name: "Préparer une session",
  },
  "/guides": {
    title: "Guides enregistrement, mixage et sortie musicale | MTNR",
    description: "Des guides concrets pour préparer ta première session, exporter tes pistes, comprendre le mastering et organiser la sortie de ton single ou de ton EP.",
    name: "Les guides du studio",
  },
};

export const indexablePaths = [...Object.keys(basePages), ...editorialPages.map(page => page.path)];

export function normalizePath(pathname: string): string {
  const path = pathname.split(/[?#]/, 1)[0];
  return path.replace(/\/+$/, "") || "/";
}

export function getBreadcrumbs(pathname: string) {
  const path = normalizePath(pathname);
  const page = editorialPages.find(item => item.path === path);
  if (!page && path !== "/guides") return [];
  return [
    { label: "Accueil", path: "/" },
    ...(page?.category === "guide" ? [{ label: "Guides", path: "/guides" }] : []),
    ...(page?.category === "service" ? [{ label: "Le studio", path: "/what-we-do" }] : []),
    { label: page?.title ?? "Guides", path },
  ];
}

export interface PageSeo {
  title: string;
  description: string;
  name: string;
  canonical?: string;
  robots: string;
  type: "website" | "article";
  structuredData?: Record<string, unknown>;
}

function offerSchema(offer: StudioOffer) {
  return {
    "@type": "Offer", name: offer.name, url: `${siteOrigin}/tarifs-studio`,
    description: [...offer.scope, offer.note].join(" "),
    ...(offer.startsAt
      ? { priceSpecification: { "@type": "PriceSpecification", minPrice: offer.amount, priceCurrency: "CHF" } }
      : { price: offer.amount, priceCurrency: "CHF", priceSpecification: { "@type": "UnitPriceSpecification", price: offer.amount, priceCurrency: "CHF", unitText: offer.unit.replace("/ ", "") } }),
    seller: { "@id": `${siteOrigin}/#organization` },
  };
}

export function getPageSeo(pathname: string): PageSeo {
  const path = normalizePath(pathname);
  const editorial = editorialPages.find(page => page.path === path);
  const base = basePages[path];
  if (!editorial && !base) return {
    title: "Page introuvable | MTNR Studio",
    description: "Cette page n’existe pas. Retrouve les prestations, les artistes et les guides de MTNR Studio.",
    name: "Page introuvable", robots: "noindex, follow", type: "website",
  };

  const title = editorial?.seoTitle ?? base.title;
  const description = editorial?.description ?? base.description;
  const name = editorial?.title ?? base.name;
  const canonical = `${siteOrigin}${path === "/" ? "/" : path}`;
  const organizationId = `${siteOrigin}/#organization`;
  const websiteId = `${siteOrigin}/#website`;
  const pageId = `${canonical}#webpage`;
  const breadcrumbs = getBreadcrumbs(path);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization", "@id": organizationId, name: "MTNR Studio",
      alternateName: ["MTNR Concept", "La Cave"], url: `${siteOrigin}/`, email: studioEmail,
      description: "Studio musical indépendant à Genève : enregistrement, mixage, mastering et production. Adresse communiquée après confirmation du projet.",
      logo: { "@type": "ImageObject", url: `${siteOrigin}/media/mtnr-logo.webp`, width: 500, height: 500 },
      contactPoint: { "@type": "ContactPoint", email: studioEmail, contactType: "Sessions et collaborations", availableLanguage: "French" },
    },
    { "@type": "WebSite", "@id": websiteId, url: `${siteOrigin}/`, name: "MTNR Studio", inLanguage: "fr", publisher: { "@id": organizationId } },
    {
      "@type": "WebPage", "@id": pageId, url: canonical, name, description, inLanguage: "fr",
      isPartOf: { "@id": websiteId }, about: { "@id": organizationId },
      ...(breadcrumbs.length ? { breadcrumb: { "@id": `${canonical}#breadcrumb` } } : {}),
    },
  ];

  if (breadcrumbs.length) graph.push({
    "@type": "BreadcrumbList", "@id": `${canonical}#breadcrumb`,
    itemListElement: breadcrumbs.map((item, index) => ({
      "@type": "ListItem", position: index + 1, name: item.label,
      item: `${siteOrigin}${item.path === "/" ? "/" : item.path}`,
    })),
  });
  if (editorial?.category === "service") graph.push({
    "@type": "Service", "@id": `${canonical}#service`, name, description, url: canonical,
    serviceType: editorial.serviceType ?? editorial.title, provider: { "@id": organizationId },
    areaServed: [{ "@type": "Place", name: "Genève" }, { "@type": "Place", name: "France voisine" }],
    mainEntityOfPage: { "@id": pageId },
    ...(serviceOffer(path) ? { offers: offerSchema(serviceOffer(path)!) } : {}),
  });
  if (path === "/tarifs-studio") graph.push({
    "@type": "OfferCatalog", "@id": `${canonical}#tarifs`, name: "Prestations et forfaits MTNR Studio",
    itemListElement: studioOffers.map(offer => ({ ...offerSchema(offer), itemOffered: { "@type": "Service", name: offer.name, url: `${siteOrigin}${offer.servicePath}`, provider: { "@id": organizationId } } })),
  });
  if (editorial?.category === "guide") graph.push({
    "@type": "Article", "@id": `${canonical}#article`, headline: name, description,
    datePublished: contentPublishedAt, dateModified: contentPublishedAt, inLanguage: "fr",
    author: { "@type": "Organization", name: "MTNR Studio", url: `${siteOrigin}/a-propos` },
    publisher: { "@id": organizationId }, mainEntityOfPage: { "@id": pageId }, image: socialImage,
  });
  // FAQ markup only describes the questions actually visible on the FAQ page.
  if (path === "/faq" && editorial?.faqs?.length) graph.push({
    "@type": "FAQPage", "@id": `${canonical}#questions`,
    mainEntity: editorial.faqs.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
  });

  return { title, description, name, canonical, robots: "index, follow, max-image-preview:large", type: editorial?.category === "guide" ? "article" : "website", structuredData: { "@context": "https://schema.org", "@graph": graph } };
}

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]!));

/** The same metadata is used at build time and on client-side navigation. */
export function renderSeoHead(pathname: string): string {
  const seo = getPageSeo(pathname);
  const meta = (attribute: "name" | "property", key: string, value: string) => `<meta data-seo ${attribute}="${key}" content="${escapeHtml(value)}" />`;
  return [
    `<title data-seo>${escapeHtml(seo.title)}</title>`,
    meta("name", "description", seo.description), meta("name", "robots", seo.robots),
    ...(seo.canonical ? [`<link data-seo rel="canonical" href="${escapeHtml(seo.canonical)}" />`] : []),
    meta("property", "og:title", seo.title), meta("property", "og:description", seo.description),
    meta("property", "og:type", seo.type), meta("property", "og:site_name", "MTNR Studio"),
    meta("property", "og:locale", "fr_CH"),
    ...(seo.canonical ? [meta("property", "og:url", seo.canonical)] : []),
    meta("property", "og:image", socialImage), meta("property", "og:image:width", "1200"), meta("property", "og:image:height", "630"),
    meta("property", "og:image:alt", "MTNR Studio — Enregistrement, mixage, mastering et production. Genève / France."),
    meta("name", "twitter:card", "summary_large_image"), meta("name", "twitter:title", seo.title),
    meta("name", "twitter:description", seo.description), meta("name", "twitter:image", socialImage),
    ...(seo.type === "article" ? [meta("property", "article:published_time", contentPublishedAt), meta("property", "article:modified_time", contentPublishedAt)] : []),
    ...(seo.structuredData ? [`<script data-seo type="application/ld+json">${JSON.stringify(seo.structuredData).replace(/</g, "\\u003c")}</script>`] : []),
  ].join("\n");
}
