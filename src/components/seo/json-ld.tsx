import {
  getOrganizationJsonLd,
  getWebPageJsonLd,
  getWebSiteJsonLd,
  type PageSeoKey,
} from "@/constants/seo";

export function PageJsonLd({ page }: { page: PageSeoKey }) {
  const webPage = getWebPageJsonLd(page);
  const nodes =
    page === "home" ? [getOrganizationJsonLd(), getWebSiteJsonLd(), webPage] : [webPage];
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": nodes,
  }).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />;
}
