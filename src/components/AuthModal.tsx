import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white z-[70] rounded-[32px] overflow-hidden shadow-2xl"
          >
            <div className="relative p-8 md:p-12">
              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 hover:bg-earth-100 rounded-full transition-colors"
              >
                <X size={24} />
              </button>

              <div className="text-center mb-10">
                <h2 className="text-4xl serif mb-2">
                  {mode === 'login' ? 'Tekrar Hoş Geldiniz' : 'Ailemize Katılın'}
                </h2>
                <p className="text-earth-500">
                  {mode === 'login' 
                    ? 'Doğal lezzetlere ulaşmak için giriş yapın.' 
                    : 'Yörem06 ayrıcalıklarından faydalanmak için kayıt olun.'}
                </p>
              </div>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                {mode === 'register' && (
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-earth-400" size={20} />
                    <input
                      type="text"
                      placeholder="Adınız Soyadınız"
                      className="w-full pl-12 pr-6 py-4 bg-earth-50 border border-earth-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all"
                    />
                  </div>
                )}
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-earth-400" size={20} />
                  <input
                    type="email"
                    placeholder="E-posta Adresiniz"
                    className="w-full pl-12 pr-6 py-4 bg-earth-50 border border-earth-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all"
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-earth-400" size={20} />
                  <input
                    type="password"
                    placeholder="Şifreniz"
                    className="w-full pl-12 pr-6 py-4 bg-earth-50 border border-earth-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all"
                  />
                </div>

                <button className="w-full py-5 bg-earth-800 text-white rounded-2xl font-bold text-lg hover:bg-earth-900 transition-all shadow-xl flex items-center justify-center gap-2 group">
                  {mode === 'login' ? 'Giriş Yap' : 'Kayıt Ol'}
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>

              <div className="mt-8 text-center">
                <p className="text-earth-600">
                  {mode === 'login' ? 'Hesabınız yok mu?' : 'Zaten üye misiniz?'}
                  <button
                    onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                    className="ml-2 text-nature-600 font-bold hover:underline"
                  >
                    {mode === 'login' ? 'Yeni Kayıt Oluştur' : 'Giriş Yap'}
                  </button>
                </p>
              </div>
            </div>
            
            <div className="bg-earth-100 p-6 text-center border-t border-earth-200">
              <p className="text-xs text-earth-500 uppercase tracking-widest font-bold">
                Güvenli Alışveriş & KVKK Korumalı
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
