export const siteConfig = {
  name: "Cotízalo Antes",
  tagline: "Comparador de Isapres en Chile",
  description:
    "Compara planes de Isapre en Chile y continúa tu cotización en línea con Cotízalo Antes.",
  url: "https://cotizaloantes.cl",
  cotizadorBaseUrl: process.env.NEXT_PUBLIC_COTIZADOR_URL ?? "https://cotizador.cotizaloantes.cl",
  /** @deprecated Usar buildGenericCotizadorUrl() o buildCotizadorUrl() */
  cotizadorIsapresUrl:
    process.env.NEXT_PUBLIC_COTIZADOR_URL ?? "https://cotizador.cotizaloantes.cl",
  ogImage: "/opengraph-image?v=2",
  logo: {
    src: "/images/logo-cotizalo-antes.png",
    alt: "Cotízalo Antes",
    width: 320,
    height: 80,
  },
  locale: "es_CL",
  language: "es-CL",
  country: "Chile",
  contact: {
    /** WhatsApp oficial de la empresa (contacto y privacidad). */
    phone: "+56929424190",
    phoneDisplay: "+56 9 2942 4190",
    email: "contacto@cotizaloantes.cl",
    whatsapp: {
      official: {
        label: "WhatsApp oficial",
        digits: "56929424190",
        phone: "+56929424190",
        display: "+56 9 2942 4190",
        href: "https://wa.me/56929424190",
      },
      sales: {
        label: "WhatsApp ventas",
        digits: "56930231316",
        phone: "+56930231316",
        display: "+56 9 3023 1316",
        href: "https://wa.me/56930231316",
      },
    },
  },
} as const;
