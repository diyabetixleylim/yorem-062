import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, CreditCard, Truck, Lock, Info, ChevronRight } from 'lucide-react';
import { CartItem } from '../constants';

interface CheckoutProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onComplete: () => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ isOpen, onClose, items, onComplete }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    phone: '',
    email: '',
    agreedToTerms: false,
    agreedToReturnPolicy: false
  });

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const SHIPPING_FEE = 179;
  const FREE_SHIPPING_THRESHOLD = 3000;
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = isFreeShipping ? 0 : SHIPPING_FEE;
  const total = subtotal + shippingCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.agreedToTerms && formData.agreedToReturnPolicy) {
      onComplete();
    } else {
      alert('Lütfen sözleşmeleri kabul ediniz.');
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-center justify-center bg-earth-900/40 backdrop-blur-md p-4 md:p-8 overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="bg-[#F5F5F3] w-full max-w-5xl rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="px-8 py-6 flex items-center justify-between bg-white border-b border-earth-100">
            <h2 className="text-2xl serif text-earth-900">Ödeme Ekranı</h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-earth-50 rounded-full transition-colors text-earth-400 hover:text-earth-900"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-8">
                {/* Order Summary */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-earth-100">
                  <h3 className="text-lg font-bold text-earth-900 mb-6 border-b border-earth-50 pb-4">Sipariş Özeti</h3>
                  <div className="space-y-4 mb-6">
                    {items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-earth-600">{item.name} ({item.unit})</span>
                        <span className="text-earth-900 font-bold">{item.quantity} x {item.price.toFixed(2)} TL</span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2 pt-4 border-t border-earth-50">
                    <div className="flex justify-between text-sm">
                      <span className="text-earth-400">Kargo Ücreti:</span>
                      <span className="text-earth-900 font-bold">{shippingCost === 0 ? 'Ücretsiz' : `${shippingCost.toFixed(2)} TL`}</span>
                    </div>
                    <div className="flex justify-between text-lg pt-2">
                      <span className="serif text-earth-900">Toplam:</span>
                      <span className="font-bold text-nature-700">{total.toFixed(2)} TL</span>
                    </div>
                  </div>
                </div>

                {/* Payment Section */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-earth-100">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-earth-900">Kart ile Ödeme</h3>
                    <div className="flex gap-2">
                      <div className="px-2 py-1 border border-earth-100 rounded bg-white flex items-center">
                        <span className="text-[10px] font-black text-blue-800 italic">VISA</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-red-500 rounded-full -mr-1.5 opacity-80"></div>
                        <div className="w-4 h-4 bg-yellow-500 rounded-full opacity-80"></div>
                      </div>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-earth-50 flex justify-center">
                    <button 
                      type="submit"
                      className="w-full md:w-auto px-12 py-4 bg-[#4A7C2C] text-white rounded-xl font-bold hover:bg-[#3D6624] transition-all shadow-lg active:scale-95"
                    >
                      Ödemeyi Tamamla
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-8">
                {/* Delivery Info */}
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-earth-100">
                  <h3 className="text-lg font-bold text-earth-900 mb-6 border-b border-earth-50 pb-4">Teslimat Bilgileri</h3>
                  <div className="space-y-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-earth-400 uppercase tracking-wider">İsim Soyisim</label>
                      <input 
                        required
                        type="text" 
                        value={formData.fullName}
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        className="w-full px-4 py-3 bg-white border border-earth-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-earth-400 uppercase tracking-wider">Adres</label>
                      <textarea 
                        required
                        rows={2}
                        value={formData.address}
                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                        className="w-full px-4 py-3 bg-white border border-earth-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all resize-none" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-earth-400 uppercase tracking-wider">Telefon</label>
                      <input 
                        required
                        type="tel" 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-4 py-3 bg-white border border-earth-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-earth-400 uppercase tracking-wider">E-posta</label>
                      <input 
                        required
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-3 bg-white border border-earth-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all" 
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Section - Full Width */}
              <div className="lg:col-span-2 space-y-4">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-earth-100 space-y-4">
                  <label className="flex items-start gap-4 cursor-pointer group">
                    <div className="relative flex items-center pt-1">
                      <input 
                        type="checkbox" 
                        required
                        checked={formData.agreedToTerms}
                        onChange={(e) => setFormData({...formData, agreedToTerms: e.target.checked})}
                        className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-earth-200 bg-white transition-all checked:bg-nature-600 checked:border-nature-600" 
                      />
                      <ShieldCheck className="absolute h-3.5 w-3.5 text-white opacity-0 peer-checked:opacity-100 left-0.5" />
                    </div>
                    <span className="text-sm text-earth-600 leading-relaxed group-hover:text-earth-900 transition-colors">
                      <span className="font-bold">Mesafeli Satış Sözleşmesi</span>'ni ve <span className="font-bold">Ön Bilgilendirme Formu</span>'nu okudum, kabul ediyorum.
                    </span>
                  </label>

                  <label className="flex items-start gap-4 cursor-pointer group">
                    <div className="relative flex items-center pt-1">
                      <input 
                        type="checkbox" 
                        required
                        checked={formData.agreedToReturnPolicy}
                        onChange={(e) => setFormData({...formData, agreedToReturnPolicy: e.target.checked})}
                        className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-earth-200 bg-white transition-all checked:bg-nature-600 checked:border-nature-600" 
                      />
                      <ShieldCheck className="absolute h-3.5 w-3.5 text-white opacity-0 peer-checked:opacity-100 left-0.5" />
                    </div>
                    <span className="text-sm text-earth-600 leading-relaxed group-hover:text-earth-900 transition-colors">
                      Gıda ürünlerinde <span className="font-bold">ambalaj açıldıktan sonra iade olmadığını</span> kabul ediyorum.
                    </span>
                  </label>

                  <div className="bg-[#FFF9F0] p-4 rounded-2xl border border-[#FFE8CC] flex items-start gap-3">
                    <Info className="text-[#FF922B] shrink-0 mt-0.5" size={18} />
                    <p className="text-sm text-[#862E00] font-medium">
                      <span className="font-bold">Dikkat:</span> Açılmış gıda ürünleri, hijyen kuralları gereği iade alınmaz.
                    </p>
                  </div>
                </div>

                {/* Footer Links */}
                <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 pt-4 pb-8 text-[11px] text-earth-400 font-medium uppercase tracking-widest">
                  <a href="#" className="hover:text-earth-900 transition-colors">Mesafeli Satış Sözleşmesi</a>
                  <div className="hidden md:block w-px h-3 bg-earth-200"></div>
                  <a href="#" className="hover:text-earth-900 transition-colors">Ön Bilgilendirme Formu</a>
                  <div className="hidden md:block w-px h-3 bg-earth-200"></div>
                  <a href="#" className="hover:text-earth-900 transition-colors">İade ve İptal Politikası</a>
                  <div className="hidden md:block w-px h-3 bg-earth-200"></div>
                  <a href="#" className="hover:text-earth-900 transition-colors">Gizlilik & KVKK Politikası</a>
                </div>
              </div>
            </form>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
