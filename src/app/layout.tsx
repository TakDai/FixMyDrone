import type { Metadata } from "next";
import "./globals.css";
import { PiedDePage } from "@/components/PiedDePage";

export const metadata: Metadata = {
  metadataBase: new URL("https://fixmydrone.fr"),
  icons: {
    icon: "/icon.svg?v=9",
    apple: "/apple-touch-icon.png?v=1",
  },
  manifest: "/appli.webmanifest",
  appleWebApp: { capable: true, title: "FixMyDrone" },
  title: "FixMyDrone : trouver et réparer une panne de drone FPV",
  description:
    "Clique sur la pièce en panne de ton drone FPV : moteurs, ESC, contrôleur de vol, vidéo, radio. Diagnostic pas à pas, solutions de pilotes et fiches des pièces.",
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
  authors: [{ name: "Tom Bigot", url: "https://tom-bigot.fr" }],
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    title: "FixMyDrone : trouver et réparer une panne de drone FPV",
    description:
      "Toutes les pannes, solutions et fiches pièces interconnectées pour votre quad FPV.",
    url: "https://fixmydrone.fr",
    siteName: "FixMyDrone.fr",
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/og-fixmydrone.png", width: 1200, height: 630, alt: "FixMyDrone, dépannage de drones FPV" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FixMyDrone : trouver et réparer une panne de drone FPV",
    description: "Le forum de dépannage interactif pour tous les pilotes de quad FPV.",
    images: ["/og-fixmydrone.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-fond text-black">{children}<PiedDePage /><script src="/installer.js?v=1" data-sw="/sw.js" defer /></body>
    </html>
  );
}
