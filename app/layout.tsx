import "./globals.css";
import type { Metadata } from "next";
import { MainNav } from "@/components/layout/main-nav";

export const metadata: Metadata = {
  title: { default: "StockFlow", template: "%s | StockFlow" },
  description: "Gestion de stock et facturation",
  metadataBase: new URL("https://stockflow-93wp.vercel.app/"),
  openGraph: {
    type: "website",
    url: "https://stockflow-93wp.vercel.app/",
    siteName: "StockFlow",
    locale: "fr_FR",
    title: "StockFlow — Inventory & Invoicing SaaS",
    description: "Application SaaS de gestion des produits, des stocks, des clients, des devis et de la facturation.",
    images: [{
      url: "https://stockflow-93wp.vercel.app/og-image-v2.jpg",
      width: 1200,
      height: 630,
      type: "image/jpeg",
      alt: "StockFlow — aperçu public de l’application de gestion de stock et de facturation",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "StockFlow — Inventory & Invoicing SaaS",
    description: "Application SaaS de gestion des produits, des stocks, des clients, des devis et de la facturation.",
    images: [{ url: "https://stockflow-93wp.vercel.app/og-image-v2.jpg", alt: "StockFlow — aperçu public de l’application de gestion de stock et de facturation" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className="min-h-screen antialiased">
        <MainNav />
        <div id="main-content">{children}</div>
      </body>
    </html>
  );
}
