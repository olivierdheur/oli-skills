import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import { getAllSkills } from "@/lib/skills";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const productTitle = "Skills Mixer";
const productDescription =
  "Browse AI agent skills and install them for Cursor, Claude, Codex, and other agents.";

export const metadata: Metadata = {
  metadataBase: new URL("https://skillsmixer.com"),
  title: productTitle,
  description: productDescription,
  applicationName: productTitle,
  openGraph: {
    title: productTitle,
    description: productDescription,
    siteName: productTitle,
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const catalog = getAllSkills().map((skill) => ({
    slug: skill.slug,
    name: skill.name,
    source: skill.source,
  }));

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <Providers catalog={catalog}>{children}</Providers>
      </body>
    </html>
  );
}
