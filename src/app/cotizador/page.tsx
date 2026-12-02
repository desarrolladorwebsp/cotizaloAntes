import Link from "next/link";

import { CotizadorEmbedSection } from "@/components/cotizador";
import { PageJsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { createPageMetadata } from "@/constants/seo";

export const metadata = createPageMetadata({ page: "cotizador" });

const comparisonCriteria = [
  {
    title: "Precio del plan",
    description:
      "Compara el valor mensual para la misma persona o grupo familiar y pide el detalle de los conceptos incluidos en la cotización.",
  },
  {
    title: "Coberturas y topes",
    description:
      "Revisa por separado la atención ambulatoria y hospitalaria. Considera tanto el porcentaje de cobertura como el tope aplicable a cada prestación.",
  },
  {
    title: "Clínicas y prestadores",
    description:
      "Comprueba si los centros donde te atiendes están en la red del plan y cómo cambia la cobertura al usar otros prestadores.",
  },
];

export default function CotizadorPage() {
  return (
    <>
      <PageJsonLd page="cotizador" />
      <CotizadorEmbedSection asPage />

      <Container size="xl" className="space-y-8 py-12 sm:py-16">
        <section className="space-y-4" aria-labelledby="como-comparar">
          <h2 id="como-comparar" className="text-2xl font-bold tracking-tight sm:text-3xl">
            Cómo comparar planes de Isapre
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Usa los mismos datos en cada cotización y revisa estas tres condiciones en la
            documentación del plan.
          </p>
          <ul className="grid gap-5 sm:grid-cols-3">
            {comparisonCriteria.map(({ title, description }) => (
              <li key={title} className="space-y-2 rounded-xl border p-5">
                <h3 className="font-semibold">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
              </li>
            ))}
          </ul>
          <Link
            className="inline-block font-semibold underline underline-offset-4"
            href="/nosotros"
          >
            Conoce cómo funciona Cotízalo Antes
          </Link>
        </section>
      </Container>
    </>
  );
}
