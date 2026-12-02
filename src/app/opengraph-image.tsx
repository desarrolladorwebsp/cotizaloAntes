import { createSocialImage, socialImageSize } from "@/components/seo/social-image";

export const alt = "Cotízalo Antes · Comparador de Isapres";
export const size = socialImageSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createSocialImage({
    title: "Compara planes de Isapre",
    subtitle: "Cotiza tu plan de salud en Chile",
    topics: "Precio · Cobertura · Red de atención",
  });
}
