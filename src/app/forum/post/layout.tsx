import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Discussion du forum FPV | FixMyDrone',
  description: 'Discussion du forum d\'entraide FixMyDrone sur une panne de drone FPV.',
  // Le contenu dépend du paramètre ?id= côté client : une seule URL statique,
  // canonisée vers le forum pour ne pas indexer une coquille vide.
  alternates: { canonical: '/forum/' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
