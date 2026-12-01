import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { CurtainFooter } from "@/components/curtain-footer";
import { MotionProvider } from "@/components/motion/motion-provider";
import { site } from "@/lib/content";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-display",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const origin = process.env.SITE_URL || site.defaultOrigin;

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: site.title, template: "%s — Mriganka Mondal" },
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/social-card.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/social-card.png"] },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#131311",
  colorScheme: "dark",
};

// Runs before first paint: marks JS as available so motion start states apply.
const boot = 'document.documentElement.classList.add("js");';

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body className={display.variable + " " + mono.variable}>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <CurtainFooter />
        <MotionProvider />
      </body>
    </html>
  );
}
