/* eslint-disable @next/next/no-img-element -- Open Graph images embed the approved icon as a data URL. */
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/constants/site";

export const socialImageSize = { width: 1200, height: 630 };

type SocialImageProps = {
  title: string;
  subtitle: string;
  topics: string;
};

export async function createSocialImage({ title, subtitle, topics }: SocialImageProps) {
  const icon = await readFile(join(process.cwd(), "public", "favicon.png"));

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "linear-gradient(130deg, #111214 0%, #201810 100%)",
        padding: "64px 72px",
        color: "#fffaf5",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <img
          width={70}
          height={70}
          alt=""
          src={`data:image/png;base64,${icon.toString("base64")}`}
        />
        <span style={{ fontSize: 34, fontWeight: 700 }}>{siteConfig.name}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 19 }}>
        <div style={{ fontSize: 63, fontWeight: 700, lineHeight: 1.1, maxWidth: 1010 }}>
          {title}
        </div>
        <div style={{ fontSize: 33, color: "#ff9d4d", lineHeight: 1.2 }}>{subtitle}</div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "#d6c8bc",
          fontSize: 22,
        }}
      >
        <span>{topics}</span>
        <span>cotizaloantes.cl</span>
      </div>
    </div>,
    socialImageSize,
  );
}
