import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  Instrument_Serif,
  Geist_Mono,
} from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/layout/Footer";
// junto dos outros imports
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// next/font baixa e hospeda as fontes no próprio site (sem pedir ao Google em cada visita)
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["wdth"], // eixo de largura, usado no wordmark que "respira"
  variable: "--font-bricolage",
  display: "swap",
});

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

// Só o itálico, usado em 1 ou 2 palavras de destaque. Aparece nos títulos da primeira dobra,
// então carrega junto com a página (evita o texto "pular" quando a fonte chega).
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "swap",
});

// Usada em rótulos, preços e filtros: também fica na primeira dobra.
const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  // Transforma os endereços relativos em absolutos (canonical, imagens de compartilhamento)
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Fôlego | Movimento com respiro",
    template: "%s | Fôlego",
  },
  description:
    "Roupas de corrida e bem-estar para o intervalo entre o esforço e o descanso. Projeto de portfólio.",
  applicationName: SITE_NAME,
  // "./" faz cada página apontar para o próprio endereço, sem os parâmetros (?categoria=...)
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE_NAME,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ece8df",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${sans.variable} ${serif.variable} ${mono.variable}`}
    >
      <body>
        <CartProvider>
          <a
            href="#conteudo"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-bone"
          >
            Pular para o conteúdo
          </a>
          <AnnouncementBar />
          <Header />
          {children}
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
