import { createSocialImage, socialImageSize } from "@/components/seo/social-image";
import { pageSeo } from "@/constants/seo";

export const alt = "Cotízalo Antes · Cómo comparar planes de Isapre en Chile";
export const size = socialImageSize;
export const contentType = "image/png";

export default function IsapreGuideOpenGraphImage() {
  return createSocialImage({
    title: pageSeo.guiaIsapres.title,
    subtitle: "Qué revisar antes de contratar",
    topics: "Precio mensual · Topes · Prestadores",
  });
}
