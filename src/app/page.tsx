import { Converter } from "@/components/Converter";
import Script from "next/script";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "HEIC to JPG Converter",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Web",
    description:
      "Free online tool to convert HEIC to JPG instantly in your browser. Unlimited uploads, no signup, no watermark.",
    offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I convert HEIC to JPG?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Drag and drop your .HEIC files into the box or tap to select them. Conversions start automatically. Download each JPG or all as a ZIP.",
        },
      },
      {
        "@type": "Question",
        name: "Is this HEIC to JPG converter free and unlimited?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. It is completely free with no limits and no watermarks.",
        },
      },
      {
        "@type": "Question",
        name: "Are my photos private?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Yes. Conversions happen locally in your browser. Your HEIC images never leave your device.",
        },
      },
    ],
  };

  return (
    <main className="min-h-screen px-4 py-12 sm:py-16 md:py-20 bg-[--background] text-[--foreground]">
      <section className="mx-auto max-w-5xl">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-center">
          HEIC to JPG Converter
        </h1>
        <p className="mt-4 text-center text-balance text-neutral-600 dark:text-neutral-300">
          Convert HEIC to JPEG instantly at 100% quality. Free, unlimited, and private — runs entirely in your browser.
        </p>
        <div className="mt-10">
          <Converter />
        </div>
        <p className="mt-12 text-sm text-neutral-500 text-center">
          Your images never leave your device. Conversions happen locally for maximum privacy.
        </p>
      </section>
      <section className="mx-auto max-w-5xl mt-16">
        <h2 className="text-2xl font-semibold">How to convert HEIC to JPG</h2>
        <ol className="mt-4 list-decimal list-inside space-y-2 text-neutral-700 dark:text-neutral-300">
          <li>Drag and drop your HEIC photos, or click to select them.</li>
          <li>Wait a moment while they convert to JPG automatically (100% quality).</li>
          <li>Download individual JPGs or all files as a ZIP.</li>
        </ol>
        <h3 className="mt-10 text-xl font-semibold">Why choose this HEIC to JPG converter?</h3>
        <ul className="mt-3 list-disc list-inside space-y-2 text-neutral-700 dark:text-neutral-300">
          <li>Unlimited and free — no file caps, no signups, no watermarks.</li>
          <li>Private by design — everything runs in your browser.</li>
          <li>Fast conversions with high‑quality JPEG output.</li>
          <li>Batch downloads — save all JPGs in one ZIP.</li>
        </ul>
        <h3 className="mt-10 text-xl font-semibold">What is HEIC?</h3>
        <p className="mt-2 text-neutral-700 dark:text-neutral-300">
          HEIC is Apple’s modern photo format used by iPhone and iPad. JPG (or JPEG) is universally compatible.
          Use this tool to quickly convert HEIC to JPG for easy sharing and uploading anywhere.
        </p>
      </section>
      <Script
        id="ld-json"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Script
        id="faq-json"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
    </main>
  );
}
