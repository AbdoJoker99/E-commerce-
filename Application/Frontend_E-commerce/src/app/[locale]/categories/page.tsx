import { useTranslations } from 'next-intl';

export default function CategoriesPage() {
  const t = useTranslations('Navigation');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-[70vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold mb-4">{t('categories')}</h1>
      <p className="text-gray-500 max-w-lg">
        This is a placeholder for the Categories page. Here we will display different product categories like Electronics, Fashion, etc.
      </p>
    </div>
  );
}
