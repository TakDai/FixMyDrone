import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fixmydrone.fr"),
  icons: {
    icon: "/icon.svg?v=8",
  },
  title: {
    default: "FixMyDrone.fr — Forum, Diagnostics & Catalogue Dépannage Drone FPV",
    template: "%s | FixMyDrone.fr",
  },
  description:
    "Plateforme communautaire d'entraide pour pilotes de drones FPV en France. Diagnostics de pannes par composant (Moteurs, ESC, FC Betaflight, DJI O3, ExpressLRS) et catalogue interconnecté.",
  keywords: [
    "drone fpv",
    "dépannage drone",
    "fixmydrone",
    "réparation drone fpv",
    "betaflight desync",
    "moteurs brushless",
    "esc stack 4in1",
    "dji o3 air unit",
    "expresslrs bind",
    "multi-motors",
  ],
  authors: [{ name: "Communauté FixMyDrone.fr" }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    title: "FixMyDrone.fr — Dépannage & Catalogue Pièces FPV",
    description:
      "Toutes les pannes, solutions et fiches pièces interconnectées pour votre quad FPV.",
    url: "/",
    siteName: "FixMyDrone.fr",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FixMyDrone.fr — Entraide FPV",
    description: "Le forum de dépannage interactif pour tous les pilotes de quad FPV.",
  },
};


const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://fixmydrone.fr/#website",
      name: "FixMyDrone.fr",
      alternateName: ["Fix-My-Drone", "Fix My Drone"],
      url: "https://fixmydrone.fr/",
      inLanguage: "fr-FR",
      publisher: { "@id": "https://fixmydrone.fr/#org" },
    },
    {
      "@type": "Organization",
      "@id": "https://fixmydrone.fr/#org",
      name: "FixMyDrone.fr",
      url: "https://fixmydrone.fr/",
      logo: "https://fixmydrone.fr/icon.svg",
      sameAs: ["https://github.com/TakDai/FixMyDrone", "https://multi-motors.fr/", "https://seeworld.fr/"],
      parentOrganization: { "@type": "Organization", name: "SEEWORLD", url: "https://seeworld.fr/" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-black text-zinc-100">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
