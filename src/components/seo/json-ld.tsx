import {
  getArticleJsonLd,
  getBreadcrumbJsonLd,
  getOrganizationJsonLd,
  getWebPageJsonLd,
  getWebSiteJsonLd,
  type PageSeoKey,
} from "@/constants/seo";

export function PageJsonLd({ page }: { page: PageSeoKey }) {
  const webPage = getWebPageJsonLd(page);
  const nodes: object[] =
    page === "home" ? [getOrganizationJsonLd(), getWebSiteJsonLd(), webPage] : [webPage];
  const breadcrumbs = getBreadcrumbJsonLd(page);
  const article = getArticleJsonLd(page);

  if (breadcrumbs) nodes.push(breadcrumbs);
  if (article) nodes.push(article);

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": nodes,
  }).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />;
}
