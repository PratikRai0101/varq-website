import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

// varq.app does not resolve yet; social crawlers need an absolute URL that
// actually serves the share image. Set NEXT_PUBLIC_SITE_URL once a custom
// domain is live.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://varq.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Varq — A native e-reader for Mac and iPad",
  description:
    "The Apple Books polish Calibre never had. A native, open-source e-reader for Mac and iPad. Reads EPUB, PDF, and CBZ, with pages that turn like paper.",
  keywords: [
    "e-reader",
    "macOS",
    "iPad",
    "e-ink",
    "EPUB",
    "PDF",
    "CBZ",
    "open source",
    "SwiftUI",
    "reading app",
    "Varq",
  ],
  authors: [{ name: "Pratik Rai", url: "https://github.com/PratikRai0101" }],
  openGraph: {
    title: "Varq — A native e-reader for Mac and iPad",
    description:
      "The Apple Books polish Calibre never had. Native and open source, with pages that turn like paper.",
    url: siteUrl,
    siteName: "Varq",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Varq, a native, open-source e-reader for Mac and iPad, showing its library",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Varq — A native e-reader for Mac and iPad",
    description:
      "The Apple Books polish Calibre never had. Native and open source, with pages that turn like paper.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-varq-paper text-varq-ink">
        {children}
      </body>
    </html>
  );
}
