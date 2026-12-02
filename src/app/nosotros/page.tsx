import Link from "next/link";

import { PageJsonLd } from "@/components/seo/json-ld";
import { PageBreadcrumbs } from "@/components/seo/page-breadcrumbs";
import { PageContainer } from "@/components/visual";
import { createPageMetadata } from "@/constants/seo";
import { siteConfig } from "@/constants/site";

export const metadata = createPageMetadata({ page: "nosotros" });

export default function NosotrosPage() {
  return (
    <>
      <PageJsonLd page="nosotros" />
      <PageContainer className="mx-auto max-w-3xl gap-8 px-5 py-10 sm:px-8 sm:py-16">
        <PageBreadcrumbs page="nosotros" />
        <header className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Sobre Cotízalo Antes</h1>
          <p className="text-muted-foreground text-base leading-relaxed sm:text-lg">
            Somos una plataforma chilena para comparar planes de Isapre y continuar la cotización en
            línea. Puedes explorar opciones desde el sitio y consultar a un asesor cuando tengas
            preguntas sobre un plan.
          </p>
        </header>

        <section className="space-y-3" aria-labelledby="como-funciona">
          <h2 id="como-funciona" className="text-xl font-semibold">
            Cómo funciona
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            El comparador usa la región, la edad y el ingreso que indicas para presentar
            alternativas. La cotización se completa en Isapres Premium desde el enlace de Cotízalo
            Antes. Revisa con el asesor qué condiciones incluye el plan que te interesa.
          </p>
          <Link className="font-semibold underline underline-offset-4" href="/cotizador">
            Ir al cotizador de Isapres
          </Link>
        </section>

        <section className="space-y-3" aria-labelledby="ayuda-y-privacidad">
          <h2 id="ayuda-y-privacidad" className="text-xl font-semibold">
            Ayuda y privacidad
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Puedes comunicarte por el{" "}
            <a
              className="underline underline-offset-4"
              href={siteConfig.contact.whatsapp.official.href}
            >
              WhatsApp oficial
            </a>
            . Consulta cómo se usan tus datos y cómo ejercer tus derechos en la{" "}
            <Link className="underline underline-offset-4" href="/politica-privacidad">
              política de privacidad
            </Link>
            .
          </p>
        </section>
      </PageContainer>
    </>
  );
}
