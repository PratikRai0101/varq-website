import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Social share card served at /og-image.png (referenced by og:image and
// twitter:image in layout.tsx). Mirrors the landing hero: wordmark panel with
// halftone on the left, sky screenshot panel with the ink tagline strip and
// cream footer on the right.
//
// The site uses `output: "export"`, so this renders once at build time into a
// real `.png` file that any static host serves as image/png.
export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

const colors = {
  paper: "#FBF8F1",
  ink: "#1C2348",
  sky: "#DCE6F1",
  cream: "#F4EFE4",
  sun: "#F2B544",
};

const asset = (name: string) => readFile(join(process.cwd(), "assets/og", name));

export async function GET() {
  const [inter500, inter700, inter800, screenshot, mark] = await Promise.all([
    asset("Inter-500.ttf"),
    asset("Inter-700.ttf"),
    asset("Inter-800.ttf"),
    asset("library-mac.png"),
    asset("varq-icon.png"),
  ]);

  const screenshotSrc = `data:image/png;base64,${screenshot.toString("base64")}`;
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;
  // Same dot grid as the site's HalftonePattern component.
  const halftone = (opacity: number) => {
    const dot = `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><circle cx="5" cy="5" r="1.3" fill="rgba(28,35,72,${opacity})"/></svg>`;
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
          background: colors.paper,
          fontFamily: "Inter",
          color: colors.ink,
          border: `2px solid ${colors.ink}`,
        }}
      >
        {/* Left: wordmark */}
        <div
          style={{
            width: 520,
            display: "flex",
            flexDirection: "column",
            borderRight: `2px solid ${colors.ink}`,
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
            <img src={markSrc} width={64} height={64} alt="" />
            <div
              style={{
                fontSize: 17,
                fontWeight: 500,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: "rgba(28,35,72,0.75)",
              }}
            >
              For Mac and iPad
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
              borderTop: `2px solid ${colors.ink}`,
              padding: "0 44px 30px",
              ...halftone(0.9),
            }}
          >
            <div
              style={{
                display: "flex",
                background: colors.paper,
                padding: "8px 14px",
                fontSize: 20,
                fontWeight: 500,
                color: colors.ink,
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
              background: colors.sky,
              ...halftone(0.08),
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={screenshotSrc}
              width={520}
              height={349}
              alt=""
              style={{
                borderRadius: 10,
                boxShadow: "0 24px 48px rgba(28,35,72,0.35)",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              borderTop: `2px solid ${colors.ink}`,
              background: colors.ink,
              color: "rgba(255,255,255,0.92)",
              padding: "24px 36px",
              fontSize: 30,
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: -0.5,
            }}
          >
            <span>The Apple Books polish&nbsp;</span>
            <span style={{ color: colors.sun }}>Calibre</span>
            <span>&nbsp;never had.</span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: `2px solid ${colors.ink}`,
              background: colors.cream,
              padding: "16px 36px",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 2.5,
              textTransform: "uppercase",
              color: colors.ink,
            }}
          >
            <span>EPUB · PDF · CBZ</span>
            <span style={{ textTransform: "none", letterSpacing: 0.5 }}>
              macOS 15+ · iPadOS 18+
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
