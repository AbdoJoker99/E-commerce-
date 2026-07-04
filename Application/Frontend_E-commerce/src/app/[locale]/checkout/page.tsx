'use client';
import { useState } from 'react';
import { ArrowRight, CreditCard, MapPin, Building, CheckCircle2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';

const ALEXANDRIA_ZONES = [
  { id: 1, name: 'Smouha', nameAr: 'سموحة', fee: 30 },
  { id: 2, name: 'Sidi Gaber', nameAr: 'سيدي جابر', fee: 25 },
  { id: 3, name: 'Miami', nameAr: 'ميامي', fee: 40 },
  { id: 4, name: 'Mandara', nameAr: 'المندرة', fee: 45 },
  { id: 5, name: 'Agami', nameAr: 'العجمي', fee: 70 },
  { id: 6, name: 'Camp Caesar', nameAr: 'كامب شيزار', fee: 20 },
];

export default function CheckoutPage() {
  const params = useParams();
  const locale = params?.locale || 'en';
  // Note: t is not setup for checkout specifically in messages yet, falling back to static strings for demonstration
  // In a real app we'd add these to messages/en.json and messages/ar.json
  
  const [selectedZone, setSelectedZone] = useState<number | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<string>('paymob');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const cartSubtotal = 1299; // Mock subtotal
  const selectedZoneData = ALEXANDRIA_ZONES.find(z => z.id === selectedZone);
  const deliveryFee = selectedZoneData?.fee || 0;
  const total = cartSubtotal + deliveryFee;

  const handleCheckout = () => {
    setIsProcessing(true);
    // Simulate API call to /api/checkout
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <CheckCircle2 className="w-24 h-24 text-green-500 mb-6" />
        <h1 className="text-4xl font-bold mb-4">{locale === 'ar' ? 'تم تأكيد الطلب بنجاح!' : 'Order Confirmed!'}</h1>
        <p className="text-gray-500 max-w-md mx-auto">
          {locale === 'ar' 
            ? 'شكراً لتسوقك معنا. سيتم توصيل طلبك قريباً إلى منطقتك في الإسكندرية.' 
            : 'Thank you for shopping with Alxocart. Your order is being processed and will be delivered to your zone in Alexandria shortly.'}
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">{locale === 'ar' ? 'إتمام الشراء' : 'Checkout'}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-8">
          
          {/* Section 1: Delivery Zone */}
          <div className="bg-white dark:bg-dark-card p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <MapPin className="text-primary-500 w-5 h-5" />
              {locale === 'ar' ? 'اختر منطقة التوصيل' : 'Select Delivery Zone'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ALEXANDRIA_ZONES.map(zone => (
                <button
                  key={zone.id}
                  onClick={() => setSelectedZone(zone.id)}
                  className={`p-4 border rounded-xl flex items-center gap-3 transition-all text-left ${selectedZone === zone.id ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 ring-1 ring-primary-500' : 'border-gray-200 dark:border-white/10 hover:border-primary-300'}`}
                >
                  <Building className={`w-5 h-5 ${selectedZone === zone.id ? 'text-primary-500' : 'text-gray-400'}`} />
                  <div>
                    <div className="font-bold">{locale === 'ar' ? zone.nameAr : zone.name}</div>
                    <div className="text-sm text-gray-500">+{zone.fee} EGP</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Section 2: Payment Method */}
          <div className="bg-white dark:bg-dark-card p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-white/5">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <CreditCard className="text-primary-500 w-5 h-5" />
              {locale === 'ar' ? 'طريقة الدفع' : 'Payment Gateway'}
            </h2>
            <div className="space-y-4">
              <button
                onClick={() => setPaymentMethod('paymob')}
                className={`w-full p-4 border rounded-xl flex items-center justify-between transition-all ${paymentMethod === 'paymob' ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 ring-1 ring-primary-500' : 'border-gray-200 dark:border-white/10'}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">Paymob</div>
                  <span className="font-bold">{locale === 'ar' ? 'بطاقة الائتمان / فوري (بيموب)' : 'Credit Card / Fawry (Paymob)'}</span>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'paymob' ? 'border-primary-500' : 'border-gray-300'}`}>
                  {paymentMethod === 'paymob' && <div className="w-2.5 h-2.5 bg-primary-500 rounded-full" />}
                </div>
              </button>
              
              <button
                onClick={() => setPaymentMethod('stripe')}
                className={`w-full p-4 border rounded-xl flex items-center justify-between transition-all ${paymentMethod === 'stripe' ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 ring-1 ring-primary-500' : 'border-gray-200 dark:border-white/10'}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-8 bg-[#635BFF] rounded flex items-center justify-center text-white text-xs font-bold">Stripe</div>
                  <span className="font-bold">{locale === 'ar' ? 'دفع دولي (سترايب)' : 'International (Stripe)'}</span>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'stripe' ? 'border-primary-500' : 'border-gray-300'}`}>
                  {paymentMethod === 'stripe' && <div className="w-2.5 h-2.5 bg-primary-500 rounded-full" />}
                </div>
              </button>
            </div>
          </div>

        </div>

        {/* Order Summary sidebar */}
        <div className="bg-gray-50 dark:bg-dark-card p-6 rounded-2xl h-fit border border-gray-100 dark:border-white/5">
          <h2 className="text-xl font-bold mb-6">{locale === 'ar' ? 'ملخص الطلب' : 'Order Summary'}</h2>
          
          <div className="space-y-4 text-sm mb-6">
            <div className="flex justify-between">
              <span className="text-gray-500">{locale === 'ar' ? 'المجموع الفرعي' : 'Subtotal'}</span>
              <span className="font-medium">EGP {cartSubtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">{locale === 'ar' ? 'رسوم التوصيل' : 'Delivery Fee'}</span>
              <span className="font-medium">
                {selectedZone ? `EGP ${deliveryFee.toFixed(2)}` : (locale === 'ar' ? 'يحدد لاحقاً' : 'TBD')}
              </span>
            </div>
            <div className="border-t border-gray-200 dark:border-white/10 pt-4 mt-4 flex justify-between items-center font-bold text-lg">
              <span>{locale === 'ar' ? 'الإجمالي' : 'Total'}</span>
              <span className="text-primary-500">EGP {total.toFixed(2)}</span>
            </div>
          </div>

          <button
            disabled={!selectedZone || isProcessing}
            onClick={handleCheckout}
            className="w-full py-4 bg-primary-600 hover:bg-primary-500 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            {isProcessing ? (
              <span className="animate-pulse">{locale === 'ar' ? 'جاري المعالجة...' : 'Processing...'}</span>
            ) : (
              <>
                {locale === 'ar' ? 'تأكيد الدفع' : 'Confirm Payment'}
                <ArrowRight className="w-5 h-5 rtl:rotate-180" />
              </>
            )}
          </button>
          {!selectedZone && (
            <p className="text-red-500 text-xs mt-3 text-center">
              {locale === 'ar' ? '* يرجى اختيار منطقة التوصيل أولاً' : '* Please select a delivery zone first'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
