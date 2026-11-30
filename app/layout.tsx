import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { config } from "@/portfolio.config";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
// Fonts for the "clarity" preset (only downloaded by browsers when that theme uses them)
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", axes: ["wdth"] });
const plex = IBM_Plex_Sans({ subsets: ["latin"], variable: "--font-plex", weight: ["400", "500", "600"] });
const isLight = config.theme.preset === "clarity";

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

export const viewport: Viewport = isLight
  ? { themeColor: "#eef1f5", colorScheme: "light" }
  : { themeColor: "#0b1020", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const themeVars = {
    "--color-accent": config.theme.accent,
    "--color-accent-2": config.theme.accent2,
  } as React.CSSProperties;
  return (
    <html lang="en" data-theme={config.theme.preset} className={`${jakarta.variable} ${archivo.variable} ${plex.variable}`} style={themeVars}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
