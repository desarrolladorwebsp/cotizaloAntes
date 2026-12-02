import { CotizadorEmbedSection } from "@/components/cotizador";
import { HeroSection } from "@/components/hero";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us";
import { PageJsonLd } from "@/components/seo/json-ld";
import { createPageMetadata } from "@/constants/seo";

export const metadata = createPageMetadata({ page: "home" });

export default function HomePage() {
  return (
    <>
      <PageJsonLd page="home" />
      <HeroSection />
      <WhyChooseUsSection />
      <CotizadorEmbedSection />
    </>
  );
}
