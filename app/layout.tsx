import type React from "react"
import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: {
    default: "InnovAgency - Création de Sites Web Professionnels en 7 Jours",
    template: "%s | InnovAgency",
  },
  description:
    "Agence digitale spécialisée dans la création de sites web clé en main pour petites entreprises et entrepreneurs. Pack complet incluant site vitrine, logo professionnel, SEO, Google Business et conformité RGPD. Livraison garantie en 7 jours à partir de 497€.",
  keywords: [
    "création site web",
    "agence digitale",
    "site vitrine professionnel",
    "logo professionnel",
    "référencement SEO",
    "Google Business",
    "petites entreprises",
    "entrepreneurs",
    "pack digital complet",
    "site web 7 jours",
  ],
  authors: [{ name: "InnovAgency" }],
  creator: "InnovAgency",
  publisher: "InnovAgency",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://innovagency.fr"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "InnovAgency - Création de Sites Web Professionnels en 7 Jours",
    description:
      "Pack digital complet pour petites entreprises : site vitrine + logo + SEO + Google Business. Livraison garantie en 7 jours à partir de 497€.",
    url: "https://innovagency.fr",
    siteName: "InnovAgency",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "InnovAgency - Création de Sites Web Professionnels",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "InnovAgency - Création de Sites Web Professionnels en 7 Jours",
    description:
      "Pack digital complet pour petites entreprises : site vitrine + logo + SEO + Google Business. Livraison garantie en 7 jours à partir de 497€.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={dmSans.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "InnovAgency",
              description:
                "Agence digitale spécialisée dans la création de sites web professionnels pour petites entreprises et entrepreneurs",
              url: "https://innovagency.fr",
              logo: "https://innovagency.fr/logo.png",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+33-1-23-45-67-89",
                contactType: "customer service",
                email: "contact@innovagency.fr",
                availableLanguage: "French",
              },
              address: {
                "@type": "PostalAddress",
                addressCountry: "FR",
                addressLocality: "Paris",
              },
              sameAs: ["https://www.linkedin.com/company/innovagency", "https://twitter.com/innovagency"],
              offers: {
                "@type": "Offer",
                name: "Pack Digital Complet",
                description: "Site web professionnel + Logo + SEO + Google Business + Conformité RGPD",
                price: "497",
                priceCurrency: "EUR",
                availability: "https://schema.org/InStock",
                validFrom: "2024-01-01",
              },
            }),
          }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#8b5cf6" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
