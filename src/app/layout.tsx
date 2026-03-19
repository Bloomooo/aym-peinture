import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AYM Peinture – Peintre en bâtiment à Allèves & bassin annécien',
  description:
    'AYM Peinture, entreprise familiale de peinture à Allèves (74). Peinture intérieure & extérieure, plâtrerie, ravalement de façade, isolation par l\'extérieur (ITE). Plus de 40 ans d\'expertise. Garantie décennale.',
  keywords:
    'peintre bâtiment Allèves, peinture intérieure extérieure, ravalement façade, isolation extérieure ITE, plâtrerie, bassin annécien, Saint-Jorioz, Annecy, AYM Peinture',

};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
