import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Maiz - Discover & Order Food',
  description: 'Find the best restaurants, order food, and reserve tables near you.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
