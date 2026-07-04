'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function CartDrawer({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const t = useTranslations('Index'); // using index for simple translations
  const params = useParams();
  const locale = params?.locale || 'en';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: locale === 'ar' ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: locale === 'ar' ? '-100%' : '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`fixed top-0 bottom-0 ${locale === 'ar' ? 'left-0' : 'right-0'} w-full md:w-96 bg-white dark:bg-dark-card z-50 shadow-2xl flex flex-col border-${locale === 'ar' ? 'r' : 'l'} border-gray-200 dark:border-white/10`}
          >
            <div className="p-6 flex items-center justify-between border-b border-gray-100 dark:border-white/5">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-6 h-6 text-primary-500" />
                <h2 className="text-xl font-bold">Your Cart</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-white/5 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 p-6 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 bg-primary-50 dark:bg-primary-900/30 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag className="w-10 h-10 text-primary-500" />
              </div>
              <h3 className="text-lg font-bold mb-2">Your cart is empty</h3>
              <p className="text-gray-500 text-sm mb-6 max-w-xs">Looks like you haven't added any premium Alexandria products yet.</p>
              <button onClick={onClose} className="px-6 py-3 bg-primary-50 hover:bg-primary-100 dark:bg-primary-900/50 dark:hover:bg-primary-900 text-primary-600 dark:text-primary-100 font-bold rounded-full transition-colors">
                Continue Shopping
              </button>
            </div>

            <div className="p-6 border-t border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-dark-bg/50">
              <div className="flex justify-between mb-4">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-bold">EGP 0.00</span>
              </div>
              <Link href={`/${locale}/checkout`}>
                <button className="w-full py-4 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-500/20">
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5 rtl:rotate-180" />
                </button>
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
