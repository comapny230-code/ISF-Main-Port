import type { Metadata } from "next";
import { Inter, Libre_Baskerville, Great_Vibes } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { DIWALI_ENDS_AT } from "@/components/diwali/DiwaliDecor";
import { PublicHeaderWrapper, PublicFooterWrapper } from "@/components/layout/ConditionalPublicLayout";
import { SmoothScroll } from "@/components/common/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  variable: "--font-calligraphy",
  weight: "400",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.startupjathara.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ISF Startup Jathara 2026 | Startup Jathara @ Dandakaranya",
    template: "%s | ISF Startup Jathara 2026",
  },
  description:
    "Official website for ISF Startup Jathara 2026 (18–20 December 2026, GIET University, Gunupur, Odisha). Connecting grassroots, rural, and tribal youth innovators with global investors, GCC leaders, and mentors.",
  keywords: [
    "ISF Startup Jathara 2026",
    "Startup Jathara Dandakaranya",
    "International Startup Foundation",
    "GIET University Gunupur",
    "IncubateX",
    "ACIC GIETU",
    "Tribal Entrepreneurship",
    "Rural Innovation",
    "Junicorn",
    "Odisha Startups",
    "Global Investors GCC Connect",
  ],
  authors: [{ name: "International Startup Foundation" }, { name: "GIET University" }],
  openGraph: {
    title: "ISF Startup Jathara 2026 | Startup Jathara @ Dandakaranya",
    description:
      "18–20 December 2026 at GIET University, Gunupur. Grassroots innovation, tribal youth entrepreneurship, Araku coffee networking, and global investor roundtables.",
    siteName: "ISF Startup Jathara 2026",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ISF Startup Jathara 2026",
    description: "Startup Jathara @ Dandakaranya | 18–20 December 2026 at GIET University, Gunupur, Odisha",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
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
      suppressHydrationWarning
      className={`${inter.variable} ${libreBaskerville.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fcfbf8] text-[#161e1b] selection:bg-[#c25e38]/20 selection:text-[#a74e2d]">
        {/* Hide the Diwali decorations once the festival is over (see DIWALI_ENDS_AT). */}
        <Script
          id="diwali-expiry"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `if (Date.now() >= ${Date.parse(DIWALI_ENDS_AT)}) document.documentElement.setAttribute("data-festive", "off");`,
          }}
        />

        {/* Global Butter-Smooth Scrolling Engine (Lenis) */}
        <SmoothScroll />

        {/* Skip to Main Content Link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#143e30] focus:text-[#fcfbf8] focus:rounded-md focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#d6b25e]"
        >
          Skip to main content
        </a>

        {/* Public Global Header & Announcement (Suppressed on /admin) */}
        <PublicHeaderWrapper />

        {/* Main Content Landmark */}
        <main id="main-content" className="flex-1 focus:outline-none">
          {children}
        </main>

        {/* Public Global Footer (Suppressed on /admin) */}
        <PublicFooterWrapper />

        {/* Vercel Web Analytics */}
        <Analytics />
      </body>
    </html>
  );
}
