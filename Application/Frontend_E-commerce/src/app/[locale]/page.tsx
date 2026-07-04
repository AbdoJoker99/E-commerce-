import { useTranslations } from 'next-intl';
import { ArrowRight, ShoppingCart, Star } from 'lucide-react';

export default function Home() {
  const t = useTranslations('Index');

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="relative w-full h-[600px] flex items-center justify-center overflow-hidden bg-dark-bg">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/50 to-dark-bg z-0" />
        
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6">
            {t('title')}
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            {t('description')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-full transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-500/30">
              <ShoppingCart className="w-5 h-5" />
              {t('startShopping')}
            </button>
            <button className="px-8 py-4 glass hover:bg-white/10 text-white font-bold rounded-full transition-all flex items-center justify-center gap-2">
              {t('viewCategories')}
              <ArrowRight className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products Placeholder */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('trending')}</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">{t('trendingSubtitle')}</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map((item) => (
            <div 
              key={item}
              className="bg-white dark:bg-dark-card rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-white/5 hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="h-48 bg-gray-200 dark:bg-gray-800 relative">
                <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full shadow">
                  <Star className="w-4 h-4 text-accent fill-accent" />
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm text-primary-500 font-bold mb-1">{t('category')}</p>
                <h3 className="text-lg font-bold mb-2">{t('premiumItem')} {item}</h3>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-xl font-bold">EGP 1,299</span>
                  <button className="p-2 bg-primary-50 hover:bg-primary-100 dark:bg-primary-900/50 dark:hover:bg-primary-900 text-primary-600 dark:text-primary-100 rounded-full transition-colors">
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
