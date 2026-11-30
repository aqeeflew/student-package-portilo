import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { config } from "@/portfolio.config";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

const title = `${config.fullName} — ${config.roles[0] ?? "Portfolio"}`;

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title,
  description: config.tagline,
  openGraph: {
    type: "website",
    url: "/",
    title,
    description: config.tagline,
    siteName: `${config.name} — Portfolio`,
    locale: "en_MY",
  },
  twitter: { card: "summary_large_image", title, description: config.tagline },
};

export const viewport: Viewport = { themeColor: "#0b1020", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const themeVars = {
    "--color-accent": config.theme.accent,
    "--color-accent-2": config.theme.accent2,
  } as React.CSSProperties;
  return (
    <html lang="en" className={jakarta.variable} style={themeVars}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
