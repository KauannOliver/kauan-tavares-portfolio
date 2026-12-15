import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { SiteHeader, SiteFooter } from "./shell";
import { choose, type Locale } from "./locale";
import "../app/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const preferences = `try{var t=localStorage.getItem("k1-theme"),m=localStorage.getItem("k1-motion");if(t==="light")document.documentElement.dataset.theme=t;if(m==="off")document.documentElement.dataset.motion=m}catch{}`;

export function SiteLayout({ children, locale }: { children: React.ReactNode; locale: Locale }) {
  return (
    <html lang={locale} className={`${inter.variable} ${space.variable} ${mono.variable}`} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- inline script applies preferences before first paint */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferences }} />
      </head>
      <body>
        <a className="skip-link" href="#main">{choose(locale, "Pular para o conteúdo", "Skip to content")}</a>
        <SiteHeader locale={locale} />
        {children}
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
