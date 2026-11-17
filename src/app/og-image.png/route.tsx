import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Social share card served at /og-image.png (referenced by og:image and
// twitter:image in layout.tsx). Mirrors the landing hero: white wordmark panel
// with halftone on the left, parchment screenshot panel with the dark tagline
// strip and saffron footer on the right.
//
// The site uses `output: "export"`, so this renders once at build time into a
// real `.png` file that any static host serves as image/png.
export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

const colors = {
  white: "#FFFFFF",
  dark: "#1A1A1A",
  border: "#2E2717",
  parchment: "#F5EFE3",
  saffron: "#E6AA5A",
};

const asset = (name: string) => readFile(join(process.cwd(), "assets/og", name));

export async function GET() {
  const [inter500, inter700, inter800, screenshot, mark] = await Promise.all([
    asset("Inter-500.ttf"),
    asset("Inter-700.ttf"),
    asset("Inter-800.ttf"),
    asset("reading-assistant.jpg"),
    asset("compass-mark.svg"),
  ]);

  const screenshotSrc = `data:image/jpeg;base64,${screenshot.toString("base64")}`;
  const markSrc = `data:image/svg+xml;base64,${mark.toString("base64")}`;
  // Same dot grid as the site's HalftonePattern component.
  const halftone = (opacity: number) => {
    const dot = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><circle cx="5" cy="5" r="1.3" fill="rgba(46,39,23,${opacity})"/></svg>`;
    return {
      backgroundImage: `url("data:image/svg+xml;base64,${Buffer.from(dot).toString("base64")}")`,
      backgroundRepeat: "repeat",
      backgroundSize: "10px 10px",
    };
  };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: colors.white,
          fontFamily: "Inter",
          color: colors.dark,
          border: `2px solid ${colors.border}`,
        }}
      >
        {/* Left: wordmark */}
        <div
          style={{
            width: 520,
            display: "flex",
            flexDirection: "column",
            borderRight: `2px solid ${colors.border}`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "36px 44px 0",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={markSrc} width={44} height={44} alt="" />
            <div
              style={{
                fontSize: 17,
                fontWeight: 500,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: "rgba(26,26,26,0.62)",
              }}
            >
              Native e-reader for macOS
            </div>
          </div>
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "flex-end",
              padding: "0 36px 44px",
            }}
          >
            <div
              style={{
                fontSize: 200,
                fontWeight: 800,
                letterSpacing: -12,
                lineHeight: 0.85,
              }}
            >
              Varq
            </div>
          </div>
          <div
            style={{
              height: 178,
              display: "flex",
              alignItems: "flex-end",
              borderTop: `2px solid ${colors.border}`,
              padding: "0 44px 30px",
              ...halftone(0.9),
            }}
          >
            <div
              style={{
                display: "flex",
                background: colors.white,
                padding: "8px 14px",
                fontSize: 20,
                fontWeight: 500,
                color: colors.dark,
              }}
            >
              Free & open source · MIT licensed
            </div>
          </div>
        </div>

        {/* Right: product + tagline */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: colors.parchment,
              ...halftone(0.08),
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={screenshotSrc}
              width={520}
              height={338}
              alt=""
              style={{
                borderRadius: 10,
                boxShadow: "0 24px 48px rgba(46,39,23,0.35)",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              borderTop: `2px solid ${colors.border}`,
              background: colors.dark,
              color: "rgba(255,255,255,0.92)",
              padding: "24px 36px",
              fontSize: 30,
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: -0.5,
            }}
          >
            <span>The Apple Books polish&nbsp;</span>
            <span style={{ color: colors.saffron }}>Calibre</span>
            <span>&nbsp;never had.</span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: `2px solid ${colors.border}`,
              background: colors.saffron,
              padding: "16px 36px",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 2.5,
              textTransform: "uppercase",
              color: colors.dark,
            }}
          >
            <span>EPUB · PDF · CBZ</span>
            <span style={{ textTransform: "none", letterSpacing: 0.5 }}>
              macOS 15+
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: inter500, style: "normal", weight: 500 },
        { name: "Inter", data: inter700, style: "normal", weight: 700 },
        { name: "Inter", data: inter800, style: "normal", weight: 800 },
      ],
    },
  );
}
