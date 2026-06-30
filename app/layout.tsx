import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/overlays/CartDrawer';
import { SearchPanel } from '@/components/overlays/SearchPanel';
import { Toast } from '@/components/overlays/Toast';

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000'
  ),
  title: 'NEW — Moda atemporal',
  description: 'Prendas atemporales, tejidos nobles y una silueta limpia. Una colección pensada para durar más que una temporada.',
  openGraph: {
    title: 'NEW — Moda atemporal',
    description: 'Prendas atemporales, tejidos nobles y una silueta limpia.',
    siteName: 'NEW',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEW — Moda atemporal',
    description: 'Prendas atemporales, tejidos nobles y una silueta limpia.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Hanken+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={{
          background: '#F3F1EA',
          color: '#20221E',
          fontFamily: "'Hanken Grotesk', system-ui, sans-serif",
          WebkitFontSmoothing: 'antialiased',
          minHeight: '100vh',
        }}
      >
        {/* overflowX clip clips content without creating scroll container (sticky still works) */}
        <div style={{ overflowX: 'clip', width: '100%' }}>
          <AnnouncementBar />
          <Header />
          <main style={{ display: 'block' }}>{children}</main>
          <Footer />
        </div>
        <CartDrawer />
        <SearchPanel />
        <Toast />
      </body>
    </html>
  );
}
