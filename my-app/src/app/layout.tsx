import type { Metadata, Viewport } from "next";
import { Fira_Code, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeScript } from "@/components/theme-script";
import { SiteHeader } from "@/components/layout/site-header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Taskflow è una piccola app di gestione attività costruita con Next.js: priorità, filtri e salvataggio locale.";

export const metadata: Metadata = {
  applicationName: "Taskflow",
  title: {
    default: "Taskflow",
    template: "%s · Taskflow",
  },
  description,
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: "Taskflow",
    title: "Taskflow",
    description,
  },
  twitter: {
    card: "summary",
    title: "Taskflow",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  viewportFit: "cover",
};

// Applicato prima del paint per evitare il flash di tema errato.
const themeScript = `(function(){try{var s=localStorage.getItem("taskflow-theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark");}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="it"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakartaSans.variable} ${firaCode.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <ThemeScript html={themeScript} />
        <SiteHeader />
        <div className="flex flex-1 flex-col">{children}</div>
        <footer className="border-t border-border-subtle px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-6 text-center text-xs tracking-[0.02em] text-subtle sm:pb-6">
          Costruito con Next.js e Tailwind CSS
        </footer>
      </body>
    </html>
  );
}
