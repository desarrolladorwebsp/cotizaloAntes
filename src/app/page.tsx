import Link from "next/link";

import { CotizadorEmbedSection } from "@/components/cotizador";
import { HeroSection } from "@/components/hero";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us";
import { PageJsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { createPageMetadata, pageSeo } from "@/constants/seo";

export const metadata = createPageMetadata({ page: "home" });

export default function HomePage() {
  return (
    <>
      <PageJsonLd page="home" />
      <HeroSection />
      <WhyChooseUsSection />
      <Container size="xl" className="py-10 sm:py-14">
        <section className="space-y-3" aria-labelledby="guia-de-isapres">
          <h2 id="guia-de-isapres" className="text-2xl font-bold tracking-tight">
            Qué revisar antes de elegir un plan de Isapre
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Aprende a comparar el precio mensual, los topes de cobertura y la red de clínicas.
          </p>
          <Link
            className="inline-block font-semibold underline underline-offset-4"
            href={pageSeo.guiaIsapres.path}
          >
            Leer la guía de Isapres
          </Link>
        </section>
      </Container>
      <CotizadorEmbedSection />
    </>
  );
}
