import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import { ShoppingBag, Menu, User, Globe } from 'lucide-react';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

import Header from '@/components/Header';

export const metadata: Metadata = {
  title: 'Alxocart | Premium E-commerce in Alexandria',
  description: 'The finest e-commerce experience tailored for Alexandria, Egypt.',
};

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>
}) {
  const { locale } = await params;
  const messages = await getMessages();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <html lang={locale} dir={dir}>
      <body className={inter.className} suppressHydrationWarning={true}>
        <NextIntlClientProvider messages={messages}>
          <Header />

          <main className="min-h-screen">
            {children}
          </main>

          <footer className="bg-dark-card border-t border-white/10 mt-20 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Alxocart</h2>
                <p className="text-gray-400 mt-2 text-sm max-w-sm">
                  Delivering premium quality products directly to your doorstep in Alexandria, Egypt.
                </p>
              </div>
              <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Alxocart. All rights reserved.</p>
            </div>
          </footer>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
