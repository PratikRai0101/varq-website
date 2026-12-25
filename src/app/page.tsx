"use client";

import { useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { HalftonePattern } from "@/components/HalftonePattern";

const LATEST_DMG_DOWNLOAD_URL =
  "https://github.com/PratikRai0101/Varq/releases/latest/download/Varq.dmg";
const BUILD_FROM_SOURCE_URL =
  "https://github.com/PratikRai0101/Varq#build-from-source";

/* ───────── Top Bar ───────── */
function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-varq-ink bg-varq-paper">
      <div className="flex h-14 items-stretch">
        {/* Logo */}
        <div className="flex w-14 items-center justify-center border-r border-varq-ink">
          <img src="/varq-icon.png" alt="Varq" width={36} height={36} className="h-9 w-9" />
        </div>

        {/* What it is */}
        <div className="hidden items-center border-r border-varq-ink px-6 text-xs font-medium tracking-widest uppercase text-varq-ink/60 md:flex">
          Native e-reader for Mac and iPad
        </div>

        {/* Nav */}
        <nav className="hidden flex-1 items-center justify-center gap-8 text-sm font-medium text-varq-ink md:flex">
          {["About", "Features", "Reading", "Details"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="transition-opacity hover:opacity-60"
            >
              {item}
            </a>
          ))}
          <a
            href={LATEST_DMG_DOWNLOAD_URL}
            download
            className="transition-opacity hover:opacity-60"
          >
            Download
          </a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex flex-1 items-center justify-end border-l border-varq-ink px-6 md:hidden"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Download */}
        <a
          href={LATEST_DMG_DOWNLOAD_URL}
          download
          className="hidden items-center gap-2 border-l border-varq-ink bg-varq-sun px-6 text-sm font-semibold text-varq-ink transition-opacity hover:opacity-80 md:flex"
        >
          Get Varq
          <ArrowRight size={16} />
        </a>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-b border-varq-ink bg-varq-paper px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4 text-lg font-medium">
            {["About", "Features", "Reading", "Details"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="py-2"
              >
                {item}
              </a>
            ))}
            <a
              href={LATEST_DMG_DOWNLOAD_URL}
              download
              onClick={() => setMenuOpen(false)}
              className="py-2"
            >
              Download
            </a>
            <a
              href={LATEST_DMG_DOWNLOAD_URL}
              download
              className="mt-2 inline-flex items-center gap-2 bg-varq-sun px-4 py-3 text-sm font-semibold text-varq-ink"
            >
              Get Varq <ArrowRight size={16} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

/* ───────── Hero ───────── */
function Hero() {
  return (
    <section id="about" className="relative mt-14 min-h-[calc(100vh-3.5rem)]">
      <div className="grid min-h-[calc(100vh-3.5rem)] md:grid-cols-2">
        {/* Left — White + Massive Varq */}
        <div className="relative flex flex-col border-b border-varq-ink bg-varq-paper md:border-b-0 md:border-r">
          <div className="flex flex-1 items-end p-6 md:p-10">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-[clamp(5rem,15vw,14rem)] font-bold leading-[0.85] tracking-tighter text-varq-ink"
            >
              Varq
            </motion.h1>
          </div>

          {/* Halftone bottom-left quadrant */}
          <div className="relative h-48 border-t border-varq-ink md:h-auto md:flex-1">
            <HalftonePattern dotSize={1.2} spacing={5} />
            <div className="absolute bottom-0 left-0 p-6 md:p-8">
              <p className="max-w-xs bg-varq-paper p-4 text-sm leading-relaxed text-varq-ink">
                Your books, beautifully read. A native, open-source e-reader for
                Mac and iPad, with no Electron, accounts, ads or tracking.
              </p>
            </div>
          </div>
        </div>

        {/* Right — Screenshot + Cards */}
        <div className="relative flex flex-col">
          {/* Screenshot top */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-varq-sky p-6 md:p-8">
            <HalftonePattern dotSize={1.2} spacing={5} className="opacity-[0.08]" />
            <motion.img
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              src="/screenshots/library-mac.webp"
              alt="The Varq library on a Mac, with the book being read standing in front of a sun and the shelf below"
              width={1600}
              height={1075}
              className="relative z-10 h-auto w-full max-w-[680px] rounded-xl shadow-2xl shadow-varq-ink/30"
              loading="eager"
            />
          </div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="relative border-t border-varq-ink bg-varq-ink p-6 md:p-8"
          >
            <p className="max-w-md text-lg leading-snug text-white/90">
              The Apple Books polish{" "}
              <span className="text-varq-sun">Calibre</span> never had.
              Reads the EPUB, PDF and CBZ files you already own.
            </p>
          </motion.div>

          {/* Release card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="relative border-t border-varq-ink bg-varq-cream p-6 md:p-8"
          >
            <p className="text-lg font-medium text-varq-ink">
              Free and open source, under the MIT license.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={LATEST_DMG_DOWNLOAD_URL}
                download
                className="inline-flex items-center gap-2 bg-varq-sun px-5 py-3 text-sm font-semibold text-varq-ink transition-opacity hover:opacity-80"
              >
                Download for Mac <ArrowRight size={16} />
              </a>
              <a
                href={BUILD_FROM_SOURCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-3 text-sm font-semibold text-varq-ink transition-opacity hover:opacity-60"
              >
                Build it for iPad <ArrowUpRight size={16} />
              </a>
            </div>
            <ReleaseNote className="mt-4" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/** Varq isn't notarized yet, so macOS stops the first launch. */
function ReleaseNote({ className = "" }: { className?: string }) {
  return (
    <p className={`max-w-md text-sm leading-relaxed text-varq-ink/80 ${className}`}>
      Version 1.1, for Apple silicon and Intel Macs. The first time you open it,
      macOS will stop it, because Apple hasn’t checked it yet. Go to System
      Settings › Privacy &amp; Security and click Open Anyway.
    </p>
  );
}

/* ───────── Features Grid ───────── */
function Features() {
  const features = [
    {
      title: "Library",
      text: "Drop in files or whole folders. Varq finds the covers, titles and authors, spots duplicates, and keeps the book you are reading in front.",
      bg: "bg-varq-paper",
      dark: false,
    },
    {
      title: "Reader",
      text: "Pages that turn like paper, by finger, trackpad, keyboard or tap. Bookmarks on any page, and every book opens where you left it.",
      bg: "bg-varq-night",
      dark: true,
    },
    {
      title: "Highlights",
      text: "Four colors, with notes beside the lines they belong to. Review them one at a time, or export them to Markdown, JSON or your Obsidian vault.",
      bg: "bg-varq-sky",
      dark: false,
    },
    {
      title: "Private",
      text: "A shelf that opens with Touch ID or Face ID. Its books are encrypted on disk, not just hidden from view.",
      bg: "bg-varq-cream",
      dark: false,
    },
  ];

  return (
    <section id="features" className="border-t border-varq-ink">
      <div className="grid md:grid-cols-2">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`relative min-h-[220px] border-b border-varq-ink p-8 md:min-h-[400px] md:p-10 ${f.bg} ${
              i % 2 === 0 ? "md:border-r" : ""
            }`}
          >
            {!f.dark && (
              <HalftonePattern dotSize={1} spacing={5} className="opacity-[0.08]" />
            )}
            <div className="relative">
              <h3
                className={`text-4xl font-bold tracking-tight md:text-5xl ${
                  f.dark ? "text-white" : "text-varq-ink"
                }`}
              >
                {f.title}
              </h3>
              <p
                className={`mt-4 max-w-sm text-base leading-relaxed ${
                  f.dark ? "text-white/90" : "text-varq-ink/80"
                }`}
              >
                {f.text}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ───────── Showcase ───────── */
interface Scene {
  word: string;
  text: string;
  image: string;
  /** Shown instead of a moving image to people who ask for less motion. */
  still?: string;
  alt: string;
  imageGround: string;
  textGround: string;
  textInk?: string;
}

const scenes: Scene[] = [
  {
    word: "Turn",
    text: "The page rolls over under your finger and shows what comes next. EPUBs, PDFs and comics all turn the same way.",
    image: "/screenshots/page-turn-ipad.webp",
    still: "/screenshots/page-ipad.webp",
    alt: "A page on the iPad curling over under a finger, with the next page beneath it",
    imageGround: "bg-varq-sky",
    textGround: "bg-varq-paper",
  },
  {
    word: "Write",
    text: "Draw, circle and underline with Apple Pencil, straight on the page. Add blank, lined, dotted or grid pages for longer notes. Your book’s file stays as it was.",
    image: "/screenshots/writing-ipad.webp",
    alt: "A drawing, a circled phrase and an underline written on a book page on the iPad",
    imageGround: "bg-varq-night",
    textGround: "bg-varq-cream",
  },
  {
    word: "E-ink",
    text: "One setting makes Varq look like a Kindle: soft grays, no color, and pages that change at once. Use it for one book or for everything.",
    image: "/screenshots/eink-ipad.webp",
    alt: "A book page on the iPad in black text on soft gray, with highlights in different grays",
    imageGround: "bg-[#CECECE]",
    textGround: "bg-varq-eink",
    textInk: "text-varq-eink-ink",
  },
];

function Showcase() {
  return (
    <section id="reading">
      {scenes.map((scene, i) => {
        const imageFirst = i % 2 === 0;
        return (
          <div
            key={scene.word}
            className="grid border-b border-varq-ink md:grid-cols-2"
          >
            <div
              className={`relative flex items-center justify-center border-b border-varq-ink p-10 md:border-b-0 md:p-14 ${scene.imageGround} ${
                imageFirst ? "md:border-r" : "md:order-2 md:border-l"
              }`}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-[380px] overflow-hidden rounded-[22px] border-[10px] border-[#14161F] bg-[#14161F]"
              >
                <picture>
                  {scene.still && (
                    <source
                      media="(prefers-reduced-motion: reduce)"
                      srcSet={scene.still}
                    />
                  )}
                  <img
                    src={scene.image}
                    alt={scene.alt}
                    width={900}
                    height={1295}
                    loading="lazy"
                    className="block h-auto w-full rounded-[12px]"
                  />
                </picture>
              </motion.div>
            </div>

            <div
              className={`flex flex-col justify-end gap-8 p-8 md:p-10 ${scene.textGround} ${scene.textInk ?? "text-varq-ink"}`}
            >
              <motion.h2
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="text-[clamp(4.5rem,11vw,11rem)] font-bold leading-[0.8] tracking-tighter"
              >
                {scene.word}
              </motion.h2>
              <p className="max-w-sm text-base leading-relaxed opacity-80">
                {scene.text}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}

/* ───────── Product Details ───────── */
function ProductDetails() {
  return (
    <section id="details" >
      <div className="grid md:grid-cols-[1fr_2fr_1fr]">
        {/* Left — Pattern panel */}
        <div className="relative hidden border-varq-ink bg-varq-sky md:block md:border-r">
          <HalftonePattern dotSize={1} spacing={5} className="opacity-[0.08]" />
        </div>

        {/* Center — Product positioning */}
        <div className="flex flex-col justify-between border-b border-varq-ink bg-varq-paper p-8 md:border-b-0 md:border-r md:p-12">
          <div />
          <div>
            <p className="text-xl font-medium leading-snug text-varq-ink md:text-2xl">
              A native reading space for your library, your highlights, and your next chapter.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <img src="/varq-icon.png" alt="" width={56} height={56} className="h-14 w-14" />
              <div>
                <p className="text-sm font-semibold text-varq-ink">Built for Mac and iPad</p>
                <p className="text-xs uppercase tracking-wider text-varq-ink/70">Native SwiftUI · Open source</p>
              </div>
            </div>
          </div>
          <div className="mt-8 flex items-center gap-4 text-xs text-varq-ink/70">
            <span>Native app</span>
            <div className="h-px flex-1 bg-varq-ink" />
            <span>MIT licensed</span>
          </div>
        </div>

        {/* Right — Product metadata */}
        <div className="flex flex-col justify-between bg-varq-ink p-8 md:p-10">
          <div className="space-y-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-white/70">App</p>
              <p className="mt-1 text-sm font-medium text-white">Native e-reader</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-white/70">Formats</p>
              <p className="mt-1 text-sm font-medium text-white">EPUB · PDF · CBZ</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-white/70">Platform</p>
              <p className="mt-1 text-sm font-medium text-white">macOS 15+ · iPadOS 18+</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Team / Download ───────── */
function DownloadSection() {
  return (
    <section id="download" className="border-t border-varq-ink">
      <div className="grid md:grid-cols-2">
        {/* Left — icon on ink */}
        <div className="relative flex min-h-[300px] flex-col items-center justify-center border-b border-varq-ink bg-varq-ink p-10 md:min-h-[400px] md:border-b-0 md:border-r">
          <img src="/varq-icon.png" alt="" width={128} height={128} loading="lazy" className="h-32 w-32" />
          <p className="mt-4 text-3xl font-bold text-white">Varq</p>
          <p className="mt-2 text-xs uppercase tracking-widest text-white/70">
            © 2026 Pratik Rai
          </p>
        </div>

        {/* Right — Contact */}
        <div className="flex flex-col">
          <div className="flex flex-1 flex-col justify-between p-8 md:p-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-varq-ink/70">Contact</p>
              <a
                href="https://github.com/PratikRai0101/Varq"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-lg font-medium text-varq-ink transition-opacity hover:opacity-60"
              >
                github.com/PratikRai0101/Varq
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 md:mt-0">
              <a
                href="https://github.com/PratikRai0101/Varq"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-varq-ink p-4 text-sm font-medium text-varq-ink transition-colors hover:bg-varq-cream"
              >
                GitHub <ArrowUpRight size={14} />
              </a>
              <a
                href="https://github.com/PratikRai0101/Varq/blob/main/CONTRIBUTING.md"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-varq-ink p-4 text-sm font-medium text-varq-ink transition-colors hover:bg-varq-cream"
              >
                Contribute <ArrowUpRight size={14} />
              </a>
            </div>
            <ReleaseNote className="mt-8" />
          </div>

          {/* CTA bar */}
          <a
            href={LATEST_DMG_DOWNLOAD_URL}
            download
            className="flex items-center justify-between border-t border-varq-ink bg-varq-sun p-6 text-varq-ink transition-opacity hover:opacity-80 md:p-8"
          >
            <span className="text-lg font-semibold">Download for Mac</span>
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────── Footer ───────── */
function Footer() {
  return (
    <footer className="border-t border-varq-ink bg-varq-paper">
      <div className="flex h-12 items-stretch text-xs font-medium text-varq-ink/70">
        <div className="flex items-center border-r border-varq-ink px-6">
          macOS 15+ · iPadOS 18+
        </div>
        <div className="flex flex-1 items-center px-6">
          MIT licensed
        </div>
        <div className="hidden items-center border-l border-varq-ink px-6 md:flex">
          Built with care in SwiftUI
        </div>
      </div>
    </footer>
  );
}

/* ───────── Page ───────── */
export default function Home() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      anchors: true,
      autoRaf: true,
      lerp: 0.1,
      wheelMultiplier: 0.9,
    });

    return () => lenis.destroy();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <TopBar />
      <main className="flex-1">
        <Hero />
        <Features />
        <Showcase />
        <ProductDetails />
        <DownloadSection />
      </main>
      <Footer />
    </MotionConfig>
  );
}
