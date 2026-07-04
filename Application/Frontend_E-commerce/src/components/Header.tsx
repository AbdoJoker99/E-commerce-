'use client';
import { ShoppingBag, Menu, User, Globe } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import CartDrawer from './CartDrawer';
import { useParams } from 'next/navigation';

export default function Header() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const params = useParams();
  const locale = params?.locale || 'en';

  return (
    <>
      <header className="sticky top-0 z-40 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-4">
              <Menu className="w-6 h-6 lg:hidden cursor-pointer" />
              <Link href={`/${locale}`} className="text-2xl font-bold text-gradient tracking-tight">Alxocart</Link>
            </div>
            <nav className="hidden lg:flex space-x-8">
              <Link href={`/${locale}`} className="text-sm font-medium hover:text-primary-500 transition-colors">Home</Link>
              <Link href={`/${locale}/shop`} className="text-sm font-medium hover:text-primary-500 transition-colors">Shop</Link>
              <Link href={`/${locale}/categories`} className="text-sm font-medium hover:text-primary-500 transition-colors">Categories</Link>
            </nav>
            <div className="flex items-center gap-6">
              <Link href={locale === 'en' ? '/ar' : '/en'} className="flex items-center gap-1 text-sm font-bold hover:text-primary-500 transition-colors">
                <Globe className="w-5 h-5" />
                {locale === 'en' ? 'عربي' : 'EN'}
              </Link>
              <User className="w-6 h-6 hover:text-primary-500 cursor-pointer transition-colors" />
              <div className="relative cursor-pointer" onClick={() => setIsCartOpen(true)}>
                <ShoppingBag className="w-6 h-6 hover:text-primary-500 transition-colors" />
                <span className="absolute -top-2 -right-2 bg-accent text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">0</span>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
