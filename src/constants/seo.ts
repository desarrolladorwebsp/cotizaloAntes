import type { Metadata } from "next";

import { siteConfig } from "@/constants/site";

type PageSeo = {
  path: string;
  title: string;
  description: string;
  indexable: boolean;
  publishedAt?: string;
  socialImage?: string;
};

export const pageSeo = {
  home: {
    path: "/",
    title: "Comparador de Isapres en Chile",
    description:
      "Compara planes de Isapre en Chile. Revisa opciones según tu región, edad e ingreso y cotiza tu plan de salud en línea con Cotízalo Antes.",
    indexable: true,
  },
  cotizador: {
    path: "/cotizador",
    title: "Cotizador de Isapres y planes de salud",
    description:
      "Cotiza planes de Isapre según tu edad, ingreso y región. Aprende qué revisar al comparar el precio, las coberturas y la red de atención.",
    indexable: true,
  },
  guiaIsapres: {
    path: "/guias/comparar-planes-de-isapre",
    title: "Cómo comparar planes de Isapre en Chile",
    description:
      "Guía para comparar el precio mensual, las coberturas, los topes y la red de prestadores de un plan de Isapre antes de contratar.",
    indexable: true,
    publishedAt: "2026-12-02T17:56:33-03:00",
    socialImage: "/guias/comparar-planes-de-isapre/opengraph-image",
  },
  cotizadorAfp: {
    path: "/cotizador/afp",
    title: "Cotizador de AFP en preparación",
    description: "La herramienta para comparar AFP de Cotízalo Antes está en preparación.",
    indexable: false,
  },
  cotizadorSeguros: {
    path: "/cotizador/seguros",
    title: "Cotizador de seguros en preparación",
    description: "La herramienta para cotizar seguros de Cotízalo Antes está en preparación.",
    indexable: false,
  },
  nosotros: {
    path: "/nosotros",
    title: "Nosotros y cómo funciona el comparador",
    description:
      "Conoce cómo funciona Cotízalo Antes, cómo pasar del comparador a una cotización de Isapre y dónde encontrar ayuda.",
    indexable: true,
  },
  politicaPrivacidad: {
    path: "/politica-privacidad",
    title: "Política de privacidad",
    description:
      "Consulta cómo trata tus datos personales Cotízalo Antes y cuáles son sus canales de contacto en materia de privacidad.",
    indexable: true,
  },
} as const satisfies Record<string, PageSeo>;

export type PageSeoKey = keyof typeof pageSeo;

const organizationId = `${siteConfig.url}/#organization`;
const websiteId = `${siteConfig.url}/#website`;

const breadcrumbTrails: Partial<Record<PageSeoKey, readonly PageSeoKey[]>> = {
  cotizador: ["home", "cotizador"],
  guiaIsapres: ["home", "cotizador", "guiaIsapres"],
  nosotros: ["home", "nosotros"],
};

const breadcrumbLabels: Partial<Record<PageSeoKey, string>> = {
  home: "Inicio",
  cotizador: "Cotizador de Isapres",
  guiaIsapres: "Guía de Isapres",
  nosotros: "Nosotros",
};

export function getPageBreadcrumbs(page: PageSeoKey) {
  return (breadcrumbTrails[page] ?? []).map((key) => ({
    label: breadcrumbLabels[key] ?? pageSeo[key].title,
    path: pageSeo[key].path,
  }));
}

export function createPageMetadata({ page }: { page: PageSeoKey }): Metadata {
  const config: PageSeo = pageSeo[page];
  const url = new URL(config.path, siteConfig.url);
  const shareTitle = `${config.title} | ${siteConfig.name}`;
  const imageUrl = new URL(config.socialImage ?? siteConfig.ogImage, siteConfig.url);
  const imageAlt = `${siteConfig.name} · ${config.socialImage ? config.title : "Comparador de Isapres"}`;
  const openGraph = {
    locale: siteConfig.locale,
    url,
    siteName: siteConfig.name,
    title: shareTitle,
    description: config.description,
    images: [
      {
        url: imageUrl,
        secureUrl: imageUrl,
        type: "image/png",
        width: 1200,
        height: 630,
        alt: imageAlt,
      },
    ],
  };

  return {
    title: page === "home" ? { absolute: shareTitle } : config.title,
    description: config.description,
    alternates: { canonical: url },
    openGraph: config.publishedAt
      ? {
          ...openGraph,
          type: "article",
          publishedTime: config.publishedAt,
          authors: [siteConfig.url],
        }
      : { ...openGraph, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: config.description,
      images: [{ url: config.socialImage ?? "/twitter-image?v=2", alt: imageAlt }],
    },
    robots: config.indexable
      ? { index: true, follow: true, "max-image-preview": "large" }
      : { index: false, follow: true },
  };
}

export function getOrganizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    url: `${siteConfig.url}/`,
    logo: `${siteConfig.url}${siteConfig.logo.src}`,
    description: siteConfig.description,
    sameAs: ["https://www.instagram.com/cotizalo_antes/"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.contact.whatsapp.official.phone,
      contactType: "customer service",
      areaServed: "CL",
      availableLanguage: "es",
    },
  };
}

export function getWebSiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.name,
    alternateName: "Cotizalo Antes",
    url: `${siteConfig.url}/`,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: { "@id": organizationId },
  };
}

export function getWebPageJsonLd(page: PageSeoKey) {
  const config = pageSeo[page];
  const url = new URL(config.path, siteConfig.url).href;

  return {
    "@type": page === "nosotros" ? "AboutPage" : "WebPage",
    "@id": `${url}#webpage`,
    name: config.title,
    description: config.description,
    url,
    isPartOf: { "@id": websiteId },
    ...(breadcrumbTrails[page] ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    inLanguage: siteConfig.language,
  };
}

export function getBreadcrumbJsonLd(page: PageSeoKey) {
  const items = getPageBreadcrumbs(page);
  if (items.length === 0) return undefined;

  const url = new URL(pageSeo[page].path, siteConfig.url).href;
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map(({ label, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: label,
      item: new URL(path, siteConfig.url).href,
    })),
  };
}

export function getArticleJsonLd(page: PageSeoKey) {
  const config: PageSeo = pageSeo[page];
  if (!config.publishedAt || !config.socialImage) return undefined;

  const url = new URL(config.path, siteConfig.url).href;
  const organization = {
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.name,
    url: `${siteConfig.url}/`,
  };

  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: config.title,
    description: config.description,
    author: organization,
    publisher: organization,
    datePublished: config.publishedAt,
    image: new URL(config.socialImage, siteConfig.url).href,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    inLanguage: siteConfig.language,
  };
}
