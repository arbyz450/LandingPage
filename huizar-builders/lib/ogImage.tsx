import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

/** Shared social card: navy-to-cobalt field, blueprint grid, the site's own type. */
export async function renderOg(kicker: string, title: string) {
  const [bodoni, grand, bold] = await Promise.all([
    font("LibreBodoni-Regular.ttf"),
    font("Archivo-ExtraBoldExpanded.ttf"),
    font("Archivo-Bold.ttf"),
  ]);
  const grid = Array.from({ length: 12 }, (_, i) => i);
  const long = title.length > 22;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "60px 72px", color: "white", background: "linear-gradient(100deg, #0c2147 0%, #0b3a78 55%, #0b4f96 100%)", position: "relative" }}>
        {grid.map((i) => (
          <div key={`v${i}`} style={{ position: "absolute", top: 0, bottom: 0, left: 100 * i, width: 1, background: "rgba(156,188,255,0.12)" }} />
        ))}
        {grid.slice(0, 7).map((i) => (
          <div key={`h${i}`} style={{ position: "absolute", left: 0, right: 0, top: 100 * i, height: 1, background: "rgba(156,188,255,0.12)" }} />
        ))}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <div style={{ fontFamily: "Bodoni", fontSize: 34, letterSpacing: 8 }}>HUIZAR</div>
          <div style={{ fontFamily: "ArchivoBold", fontSize: 13, letterSpacing: 9, color: "#9cbcff", marginTop: 4 }}>BUILDERS</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "ArchivoBold", fontSize: 24, letterSpacing: 1, textTransform: "uppercase" }}>{kicker}</div>
          <div style={{ fontFamily: "Grand", fontSize: long ? 68 : 96, lineHeight: 0.95, textTransform: "uppercase", marginTop: 14, maxWidth: 1060 }}>{title}</div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 34, fontFamily: "Bodoni", fontSize: 26, color: "rgba(255,255,255,0.8)" }}>
            <div style={{ width: 48, height: 1, background: "#9cbcff", marginRight: 18 }} />
            {`${site.tagline} · ${site.serviceArea}`}
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Bodoni", data: bodoni, weight: 400, style: "normal" },
        { name: "Grand", data: grand, weight: 800, style: "normal" },
        { name: "ArchivoBold", data: bold, weight: 700, style: "normal" },
      ],
    }
  );
}
