import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans, Space_Mono } from "next/font/google";
import { Providers } from "@/components/providers/Providers";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { SITE_CONTENT } from "@/data/content";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mukulsaini.dev";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFBF2" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0E12" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_CONTENT.profile.name} — ${SITE_CONTENT.profile.title}`,
    template: `%s | ${SITE_CONTENT.profile.name}`,
  },
  description:
    "Personal portfolio of Mukul Saini, a Frontend Engineer (4+ Years) in Jaipur, India specializing in React.js, Next.js, Angular, TypeScript, and fintech payment interfaces.",
  keywords: [
    "Mukul Saini",
    "Frontend Engineer",
    "Frontend Developer",
    "React.js",
    "Next.js",
    "Angular",
    "TypeScript",
    "Redux",
    "Fintech",
    "Jaipur",
    "Portfolio",
  ],
  authors: [{ name: SITE_CONTENT.profile.name }],
  creator: SITE_CONTENT.profile.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: `${SITE_CONTENT.profile.name} — The Workbench`,
    title: `${SITE_CONTENT.profile.name} — ${SITE_CONTENT.profile.title}`,
    description: SITE_CONTENT.profile.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONTENT.profile.name} — ${SITE_CONTENT.profile.title}`,
    description: SITE_CONTENT.profile.tagline,
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${bricolage.variable} ${dmSans.variable} ${spaceMono.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden antialiased">
        <Providers>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-chunky focus:border-2 focus:border-ink-light focus:bg-accent-lime focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-bold focus:text-ink-light focus:shadow-brutal"
          >
            Skip to content
          </a>
          <CustomCursor />
          {children}
        </Providers>
      </body>
    </html>
  );
}
