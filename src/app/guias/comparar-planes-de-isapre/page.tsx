import Link from "next/link";

import { PageJsonLd } from "@/components/seo/json-ld";
import { PageBreadcrumbs } from "@/components/seo/page-breadcrumbs";
import { Container } from "@/components/ui/container";
import { createPageMetadata, pageSeo } from "@/constants/seo";
import { siteConfig } from "@/constants/site";

export const metadata = createPageMetadata({ page: "guiaIsapres" });

const guide = pageSeo.guiaIsapres;

export default function IsapreGuidePage() {
  return (
    <>
      <PageJsonLd page="guiaIsapres" />
      <Container size="md" className="space-y-9 py-8 sm:py-14">
        <PageBreadcrumbs page="guiaIsapres" />

        <article className="space-y-10">
          <header className="space-y-4">
            <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">
              {guide.title}
            </h1>
            <p className="text-muted-foreground max-w-2xl text-lg leading-relaxed">
              Antes de elegir, compara cuánto pagarías al mes y cuánto desembolsarías al atenderte.
              Dos planes con precios parecidos pueden tener coberturas muy distintas para tus
              clínicas, médicos y prestaciones habituales.
            </p>
            <p className="text-muted-foreground text-sm">
              Por{" "}
              <Link className="underline underline-offset-4" href={pageSeo.nosotros.path}>
                {siteConfig.name}
              </Link>
              {" · "}
              <time dateTime={guide.publishedAt}>2 de diciembre de 2026</time>
            </p>
          </header>

          <section className="space-y-3" aria-labelledby="misma-base">
            <h2 id="misma-base" className="text-2xl font-semibold">
              1. Usa la misma base para cotizar
            </h2>
            <p className="leading-relaxed">
              Pide cotizaciones para las mismas personas y en la misma fecha. Usa la misma unidad al
              comparar el precio mensual e identifica qué conceptos están incluidos en cada monto.
              Si vas a añadir una carga, vuelve a pedir el total con la nueva composición del grupo
              familiar.
            </p>
          </section>

          <section className="space-y-3" aria-labelledby="cobertura-tope">
            <h2 id="cobertura-tope" className="text-2xl font-semibold">
              2. Lee juntos el porcentaje y el tope
            </h2>
            <p className="leading-relaxed">
              Un porcentaje de cobertura describe cuánto puede bonificar el plan según el arancel
              aplicable. El tope fija un máximo. Un plan puede anunciar un porcentaje mayor y
              terminar bonificando menos si ese máximo es más bajo. Comprueba también si existe un
              límite anual por beneficiario.
            </p>
            <p className="leading-relaxed">
              Revisa por separado las coberturas ambulatorias y hospitalarias. Para comparar el
              copago, pide que te expliquen cuánto quedaría a tu cargo en la misma atención y en el
              mismo prestador para cada plan.
            </p>
          </section>

          <section className="space-y-3" aria-labelledby="red-atencion">
            <h2 id="red-atencion" className="text-2xl font-semibold">
              3. Comprueba la red donde te atiendes
            </h2>
            <p className="leading-relaxed">
              Anota las clínicas, centros y especialidades que usas. Busca el nombre y la sede
              exactos en la documentación del plan. Confirma si la cobertura cambia entre atención
              preferente y libre elección, y qué sucede si te atiendes fuera de la red.
            </p>
          </section>

          <section className="space-y-4" aria-labelledby="antes-de-firmar">
            <h2 id="antes-de-firmar" className="text-2xl font-semibold">
              Antes de contratar
            </h2>
            <ul className="list-disc space-y-2 pl-5 leading-relaxed">
              <li>Guarda el código del plan y la cotización con su fecha.</li>
              <li>Pide el detalle de coberturas, topes y condiciones por escrito.</li>
              <li>Confirma cómo se cubren las prestaciones y prestadores que más te importan.</li>
            </ul>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Fuente oficial de orientación{" "}
              <a
                className="underline underline-offset-4"
                href="https://www.superdesalud.gob.cl/orientacion-en-salud/debes-elegir-una-isapre/"
              >
                Superintendencia de Salud de Chile
              </a>
              .
            </p>
          </section>

          <div className="bg-muted space-y-3 rounded-2xl p-5 sm:p-7">
            <h2 className="text-xl font-semibold">Aplica la guía a tu cotización</h2>
            <p className="text-muted-foreground">
              Explora opciones para tu región y usa la cotización para revisar las condiciones del
              plan.
            </p>
            <Link
              className="inline-block font-semibold underline underline-offset-4"
              href={pageSeo.cotizador.path}
            >
              Ir al cotizador de Isapres
            </Link>
          </div>
        </article>
      </Container>
    </>
  );
}
