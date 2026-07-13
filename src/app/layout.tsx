import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";

import "./globals.css";
import { cn } from "@/lib/utils";
import { getSettings } from "@/lib/data/settings";
import { ThemeProvider } from "@/components/providers/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const DEFAULT_TITLE = "INKG Portfolio — Isaac Gyasi";
const DEFAULT_DESCRIPTION =
  "Full-stack engineer specializing in Next.js, TypeScript, and MongoDB. Portfolio, projects, and contact.";
const DEFAULT_KEYWORDS = [
  "Isaac Gyasi",
  "full-stack developer",
  "Next.js",
  "TypeScript",
  "MongoDB",
  "portfolio",
];

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
  ],
  colorScheme: "dark light",
};

export async function generateMetadata(): Promise<Metadata> {
  // Editable defaults come from Website Settings; fall back to static values.
  const settings = await getSettings().catch(() => null);

  const title = settings?.siteTitle || DEFAULT_TITLE;
  const description = settings?.siteDescription || DEFAULT_DESCRIPTION;
  const keywords =
    settings?.keywords && settings.keywords.length > 0
      ? settings.keywords
      : DEFAULT_KEYWORDS;
  const ogImage = settings?.ogImage || undefined;

  return {
    metadataBase: new URL(process.env.AUTH_URL ?? "http://localhost:3000"),
    title: { default: title, template: `%s · ${title}` },
    description,
    keywords,
    authors: [{ name: "Isaac Gyasi" }],
    openGraph: {
      title,
      description,
      type: "website",
      images: ogImage ? [{ url: ogImage }] : undefined,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          inter.variable,
          spaceGrotesk.variable,
          jetbrainsMono.variable,
          "min-h-dvh"
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
