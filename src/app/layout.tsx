import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Thalassa | Destination Seafood',
  description: 'An elite culinary destination. Uncompromised freshness forged in darkness, salt, and fire.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="ambient-glow"></div>
        <div className="grain-overlay"></div>
        {children}
      </body>
    </html>
  );
}
