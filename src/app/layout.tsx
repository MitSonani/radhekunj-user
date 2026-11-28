import type { Metadata, Viewport } from 'next';
import { Header, Footer } from '@/components/layout';
import { CartProvider } from '@/contexts/CartContext';
import { WishlistProvider } from '@/contexts/WishlistContext';
import { CartDrawer } from '@/components/cart/CartDrawer';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Cotton Clique',
    template: '%s · Cotton Clique',
  },
  description:
    'A refined customer-facing portal for online fashion and wardrobe essentials. Built with Next.js and Tailwind CSS.',
  openGraph: {
    title: 'Cotton Clique',
    siteName: 'Cotton Clique',
    description:
      'A refined customer-facing portal for online fashion and wardrobe essentials.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  colorScheme: 'light',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      style={{ colorScheme: 'light' }}
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-bg-base text-text-base transition-colors duration-200">
        <CartProvider>
          <WishlistProvider>
            <Header />
            <main className="flex-grow flex flex-col w-full animate-fade-in">{children}</main>
            <Footer />
            <CartDrawer />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
