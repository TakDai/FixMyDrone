import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Forum d'entraide drone FPV : pannes, réglages et réparations",
  description: 'Forum communautaire des pilotes de drones FPV : posez vos questions de dépannage (Betaflight, ESC, moteurs, DJI O3, ExpressLRS) et partagez vos solutions.',
  alternates: { canonical: '/forum/' },
  openGraph: { title: "Forum d'entraide drone FPV : pannes, réglages et réparations", description: 'Forum communautaire des pilotes de drones FPV : posez vos questions de dépannage (Betaflight, ESC, moteurs, DJI O3, ExpressLRS) et partagez vos solutions.', url: '/forum/', images: '/opengraph-image.png' },
  twitter: { title: "Forum d'entraide drone FPV : pannes, réglages et réparations", description: 'Forum communautaire des pilotes de drones FPV : posez vos questions de dépannage (Betaflight, ESC, moteurs, DJI O3, ExpressLRS) et partagez vos solutions.', images: '/opengraph-image.png' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
