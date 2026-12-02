import type { Metadata } from "next";

import { siteConfig } from "@/constants/site";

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
} as const;

export type PageSeoKey = keyof typeof pageSeo;

const organizationId = `${siteConfig.url}/#organization`;
const websiteId = `${siteConfig.url}/#website`;

export function createPageMetadata({ page }: { page: PageSeoKey }): Metadata {
  const config = pageSeo[page];
  const url = new URL(config.path, siteConfig.url);
  const shareTitle = `${config.title} | ${siteConfig.name}`;

  return {
    title: page === "home" ? { absolute: shareTitle } : config.title,
    description: config.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title: shareTitle,
      description: config.description,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: "Cotízalo Antes · Comparador de Isapres",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: config.description,
      images: ["/twitter-image"],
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
    inLanguage: siteConfig.language,
  };
}
