export const heroConfig = {
  title: {
    prefix: "Compara Isapres",
    highlight: "antes de decidir.",
  },
  cta: {
    label: "Cotizar Isapres",
  },
  video: {
    src: process.env.NEXT_PUBLIC_HERO_VIDEO_URL?.trim(),
    posterMobile: "/images/cotizalo-poster-vertical.webp",
    posterDesktop: "/images/cotizalo-poster-horizontal.webp",
    ariaLabel: "Video promocional de Cotízalo Antes",
  },
} as const;
