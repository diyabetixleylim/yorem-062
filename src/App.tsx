import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingCart, 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  Twitter, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight,
  ArrowRight,
  Leaf,
  Truck,
  ShieldCheck,
  Heart
} from 'lucide-react';
import { PRODUCTS, Product, CartItem, Reward } from './constants';
import { ProductCard } from './components/ProductCard';
import { SpinWheel } from './components/SpinWheel';
import { Cart } from './components/Cart';
import { AuthModal } from './components/AuthModal';
import { Checkout } from './components/Checkout';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('yorem06_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Hepsi');
  const [checkoutStatus, setCheckoutStatus] = useState<'idle' | 'success'>('idle');
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'success'>('idle');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterStatus('success');
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setNewsletterStatus('idle'), 5000);
  };

  useEffect(() => {
    localStorage.setItem('yorem06_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const filteredProducts = activeCategory === 'Hepsi' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleWin = (reward: Reward) => {
    if (reward.productId) {
      const product = PRODUCTS.find(p => p.id === reward.productId);
      if (product) {
        const giftProduct = {
          ...product,
          name: `🎁 HEDİYE: ${product.name}`,
          price: 0, // Gift is free
          id: `gift-${product.id}-${Date.now()}` // Unique ID for the gift
        };
        
        setCartItems(prev => [...prev, { ...giftProduct, quantity: reward.quantity || 1 }]);
        setTimeout(() => setIsCartOpen(true), 1000);
      }
    }
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const completeCheckout = () => {
    setIsCheckoutOpen(false);
    setCheckoutStatus('success');
    setCartItems([]);
    setIsCartOpen(true); // Open cart to show success message
    setTimeout(() => {
      setCheckoutStatus('idle');
      setIsCartOpen(false);
    }, 5000);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactStatus('sending');
    setTimeout(() => {
      setContactStatus('success');
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setContactStatus('idle'), 5000);
    }, 1500);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const navItems = [
    { name: 'Anasayfa', id: 'anasayfa' },
    { name: 'Ürünler', id: 'urunler' },
    { name: 'Hikayemiz', id: 'hikayemiz' },
    { name: 'Belgelerimiz', id: 'belgelerimiz' },
    { name: 'Hediye Çarkı', id: 'hediye-carki' },
    { name: 'İletişim', id: 'iletisim' },
  ];

  return (
    <div className="min-h-screen flex flex-col selection:bg-nature-200 selection:text-nature-900">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-40 bg-earth-100/80 backdrop-blur-md border-b border-earth-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button onClick={() => setIsMenuOpen(true)} className="lg:hidden p-2 hover:bg-earth-200 rounded-full transition-colors">
              <Menu size={24} />
            </button>
            <a href="#" className="text-3xl serif font-bold tracking-tight text-earth-900">Yörem<span className="text-nature-600">06</span></a>
            
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <a 
                  key={item.id} 
                  href={`#${item.id}`}
                  className="text-sm font-bold uppercase tracking-widest text-earth-700 hover:text-nature-600 transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-3 bg-white border border-earth-200 rounded-2xl shadow-sm hover:shadow-md transition-all group"
            >
              <ShoppingCart size={20} className="text-earth-800 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-nature-600 text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow-lg animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsAuthModalOpen(true)}
              className="hidden md:block px-6 py-3 bg-earth-800 text-white rounded-2xl font-bold text-sm hover:bg-earth-900 transition-all shadow-lg hover:shadow-xl"
            >
              Giriş Yap
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed top-0 left-0 h-full w-80 bg-earth-50 z-50 p-8 flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="text-2xl serif font-bold">Yörem06</span>
                <button onClick={() => setIsMenuOpen(false)}><X size={24} /></button>
              </div>
              <div className="flex flex-col gap-6">
                {navItems.map((item) => (
                  <a 
                    key={item.id} 
                    href={`#${item.id}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-xl serif hover:text-nature-600 transition-colors"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-earth-200 pt-20" id="anasayfa">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?auto=format&fit=crop&q=80&w=1920" 
              alt="Wheat Field" 
              className="w-full h-full object-cover opacity-60"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-earth-100/90 via-earth-100/40 to-transparent"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-20">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-nature-100 text-nature-800 rounded-full text-xs font-bold tracking-widest uppercase border border-nature-200">
                <Leaf size={14} /> %100 DOĞAL & KATKISIZ
              </div>
              <h1 className="text-7xl md:text-8xl serif leading-[1.1] text-earth-900">
                Toprağın <br /> <span className="italic text-nature-700">Bereketini</span> <br /> Sofranıza Getiriyoruz
              </h1>
              <p className="text-xl text-earth-700 leading-relaxed max-w-lg">
                Ankara'nın bereketli topraklarından, geleneksel yöntemlerle üretilen en taze ve doğal köy ürünleri Yörem06 güvencesiyle kapınızda.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <a href="#ürünler" className="px-10 py-5 bg-earth-800 text-white rounded-2xl font-bold text-lg hover:bg-earth-900 transition-all shadow-xl hover:shadow-2xl flex items-center gap-2 group">
                  Hemen Alışverişe Başla
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#hikayemiz" className="px-10 py-5 bg-white text-earth-800 border-2 border-earth-800 rounded-2xl font-bold text-lg hover:bg-earth-50 transition-all flex items-center gap-2">
                  Hikayemizi Dinle
                </a>
              </div>
            </motion.div>
          </div>

          {/* Floating Badges */}
          <div className="absolute bottom-12 right-12 hidden xl:flex flex-col gap-4">
            {[
              { icon: <Truck />, text: "Hızlı Teslimat" },
              { icon: <ShieldCheck />, text: "Güvenli Ödeme" },
              { icon: <Heart />, text: "Yerli Üretim" }
            ].map((badge, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex items-center gap-3 bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-white/40"
              >
                <div className="w-10 h-10 bg-nature-100 text-nature-600 rounded-full flex items-center justify-center">
                  {badge.icon}
                </div>
                <span className="font-bold text-earth-800">{badge.text}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Products Section */}
        <section className="py-32 bg-earth-50 natural-texture" id="urunler">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
              <div className="space-y-4">
                <h2 className="text-6xl serif text-earth-900">Doğal Ürünlerimiz</h2>
                <p className="text-lg text-earth-600 max-w-xl leading-relaxed">
                  Her biri özenle seçilmiş, hiçbir katkı maddesi içermeyen, tarladan sofranıza uzanan lezzet yolculuğu.
                </p>
              </div>
              <div className="flex gap-2">
                {['Hepsi', 'Bakliyat', 'Unlar', 'Kuruyemiş', 'Atıştırmalık'].map((cat) => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-2 rounded-full border transition-all text-sm font-bold ${
                      activeCategory === cat 
                        ? 'bg-earth-800 text-white border-earth-800' 
                        : 'border-earth-200 hover:border-nature-500 hover:text-nature-600'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              <AnimatePresence mode='popLayout'>
                {filteredProducts.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={addToCart} 
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-32 bg-earth-900 text-earth-100 relative overflow-hidden" id="hikayemiz">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none hidden lg:block">
            <img 
              src="https://images.unsplash.com/photo-1501430654243-c93f86792685?auto=format&fit=crop&q=80&w=1200" 
              alt="Wheat Field" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-earth-900"></div>
          </div>
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-12"
              >
                <div className="space-y-6">
                  <h2 className="text-7xl serif leading-tight">Bizim <br /> <span className="italic text-nature-400">Hikayemiz</span></h2>
                  <div className="w-24 h-1 bg-nature-500"></div>
                </div>

                <div className="space-y-8 text-lg text-earth-200 leading-relaxed font-light max-w-xl">
                  <div className="space-y-4">
                    <p className="text-2xl serif text-white italic">"Bazı hikâyeler bir şirket kurmakla başlamaz. Bir sözle başlar."</p>
                    <p>Bizim hikâyemiz de öyle başladı.</p>
                  </div>

                  <p>
                    Yıllar önce mutfaklarımızda pişen yemeklerin kokusu başkaydı. 
                    Pilavın kokusu ayrıydı, bulgurun tadı ayrıydı. 
                    Nohut, fasulye, mercimek… hepsinin kendine has bir lezzeti vardı.
                  </p>

                  <p>
                    Çünkü o zamanlar gıda sadece bir ürün değildi. Toprağın gerçek haliydi. 
                    Zamanla raflar değişti. Tohumlar değişti. Lezzetler değişti. 
                    Ama biz bir şeyi değiştirmemeye karar verdik.
                  </p>

                  <p>
                    Toprağın bize emanet ettiği o eski tohumları korumaya… 
                    Gerçek gıdanın nasıl olması gerektiğini unutturmamaya… 
                    İşte <span className="text-nature-400 font-bold">Yörem06</span> böyle doğdu.
                  </p>

                  <p>
                    Bugün pirincimiz, bulgurumuz, nohutumuz, fasulyemiz, mercimeğimiz ve unumuz var. 
                    Ama aslında hepsinin ortak bir tarafı var: Hepsi toprağın bize verdiği haliyle. 
                    Katkısız. Doğal. Olduğu gibi.
                  </p>

                  <p>
                    Biz rafları doldurmak için ürün üretmiyoruz. 
                    Biz sofralara gerçek lezzeti yeniden hatırlatmaya çalışıyoruz.
                  </p>

                  <div className="p-8 bg-earth-800/50 rounded-3xl border border-earth-700 space-y-6">
                    <div className="flex flex-col md:flex-row gap-6 items-center">
                      <div className="w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0 border-2 border-nature-500/30">
                        <img 
                          src="https://storage.googleapis.com/static.miraibot.ai/applet-assets/ais-dev-y4iurceuvsatjvybwxwqso-437035959563/image-1742810848987.png" 
                          alt="Çömlekçatlatan Pirinç" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl serif text-nature-400">Çömlekçatlatan Pirinç</h3>
                        <p className="text-sm leading-relaxed">
                          Bu hikâyenin kalbi... Adını eski usul pilavdan alır. 
                          Çömlekte piştiğinde öyle kabarır, öyle bereketlenir ki 
                          “Bu pirinç çömleği bile çatlatır.” derler. 
                        </p>
                      </div>
                    </div>
                    <p className="text-sm italic text-earth-300">
                      Biz bu adı bir marka olsun diye değil, bir geleneği yaşatmak için taşıyoruz.
                    </p>
                  </div>

                  <p>
                    Bugün binlerce sofraya ulaşıyorsak bu bizim başarımız değil. 
                    Bu; toprağın, emeğin ve bize güvenen insanların hikâyesidir.
                  </p>

                  <div className="pt-8 border-t border-earth-800">
                    <p className="text-xl serif italic text-white">
                      “İşte gerçek gıdanın tadı bu.”
                    </p>
                    <p className="text-sm text-earth-400 mt-2">
                      Bir sofrada bu sözü duyduğumuz an anlarız ki doğru yoldayız.
                    </p>
                  </div>

                  <div className="pt-10 flex items-center gap-6">
                    <div>
                      <p className="text-2xl serif text-white">Emrah Eren</p>
                      <p className="text-sm font-bold uppercase tracking-widest text-nature-500">Yörem06 Kurucusu</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative hidden lg:block"
              >
                <div className="aspect-[3/4] rounded-[60px] overflow-hidden border-8 border-earth-800 shadow-2xl relative group">
                  <img 
                    src="https://storage.googleapis.com/static.miraibot.ai/applet-assets/ais-dev-y4iurceuvsatjvybwxwqso-437035959563/image-1742810849924.png" 
                    alt="Çömlekçatlatan Pirinç Hasadı" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-earth-900/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-12 left-12 right-12">
                    <p className="text-4xl serif text-white leading-tight">
                      Geleneksel <br /> <span className="text-nature-400">Hasat</span> Ruhu
                    </p>
                  </div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-nature-500/20 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-nature-500/20 rounded-full blur-3xl"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Documents Section */}
        <section className="py-32 bg-white" id="belgelerimiz">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20 space-y-4">
              <h2 className="text-6xl serif text-earth-900">Belgelerimiz & Sertifikalarımız</h2>
              <p className="text-lg text-earth-600 max-w-2xl mx-auto">
                Üretimden paketlemeye kadar her aşamada kalite standartlarımızı en üst seviyede tutuyoruz. 
                Doğallığımızı ve kalitemizi tescilleyen belgelerimiz.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'ISO 9001:2015', desc: 'Kalite Yönetim Sistemi', icon: <ShieldCheck className="text-nature-600" /> },
                { title: 'ISO 22000', desc: 'Gıda Güvenliği Yönetimi', icon: <ShieldCheck className="text-nature-600" /> },
                { title: 'Organik Sertifikası', desc: 'T.C. Tarım ve Orman Bakanlığı', icon: <Leaf className="text-nature-600" /> },
                { title: 'Helal Sertifikası', desc: 'Gıda Güvenliği ve Helal Üretim', icon: <ShieldCheck className="text-nature-600" /> }
              ].map((doc, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 bg-earth-50 rounded-[32px] border border-earth-100 flex flex-col items-center text-center space-y-4 group hover:bg-white hover:shadow-xl transition-all duration-500"
                >
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    {doc.icon}
                  </div>
                  <div>
                    <h4 className="text-xl serif text-earth-900">{doc.title}</h4>
                    <p className="text-sm text-earth-500 mt-1">{doc.desc}</p>
                  </div>
                  <div className="pt-4">
                    <button className="text-xs font-bold uppercase tracking-widest text-nature-600 hover:text-nature-700 underline underline-offset-4">
                      Belgeyi Görüntüle
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Spin Wheel Section */}
        <SpinWheel onWin={handleWin} />

        {/* Contact Section */}
        <section className="py-32 bg-white" id="iletisim">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-20">
              <div className="space-y-12">
                <div className="space-y-4">
                  <h2 className="text-6xl serif text-earth-900">Bize Ulaşın</h2>
                  <p className="text-lg text-earth-600 max-w-md">
                    Ürünlerimiz hakkında bilgi almak veya siparişinizle ilgili sorularınız için her zaman buradayız.
                  </p>
                </div>

                <div className="space-y-8">
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 bg-earth-100 text-earth-800 rounded-2xl flex items-center justify-center group-hover:bg-earth-800 group-hover:text-white transition-all">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-earth-900">Telefon</h4>
                      <p className="text-earth-600">+90 (312) 000 00 00</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 bg-earth-100 text-earth-800 rounded-2xl flex items-center justify-center group-hover:bg-earth-800 group-hover:text-white transition-all">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-earth-900">E-posta</h4>
                      <p className="text-earth-600">bilgi@yorem06.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 bg-earth-100 text-earth-800 rounded-2xl flex items-center justify-center group-hover:bg-earth-800 group-hover:text-white transition-all">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-earth-900">Adres</h4>
                      <p className="text-earth-600">Köy Meydanı No: 6, Ankara, Türkiye</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  {[Instagram, Facebook, Twitter].map((Icon, i) => (
                    <a key={i} href="#" className="w-12 h-12 border border-earth-200 rounded-xl flex items-center justify-center text-earth-600 hover:bg-earth-800 hover:text-white transition-all">
                      <Icon size={20} />
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-earth-50 p-10 rounded-[40px] border border-earth-200">
                {contactStatus === 'success' ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20"
                  >
                    <div className="w-20 h-20 bg-nature-100 text-nature-600 rounded-full flex items-center justify-center">
                      <ShieldCheck size={40} />
                    </div>
                    <h3 className="text-3xl serif">Mesajınız Alındı!</h3>
                    <p className="text-earth-600">En kısa sürede size dönüş yapacağız. Doğal kalın!</p>
                  </motion.div>
                ) : (
                  <form className="space-y-6" onSubmit={handleContactSubmit}>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-earth-700 uppercase tracking-widest">Ad Soyad</label>
                        <input required type="text" className="w-full px-6 py-4 bg-white border border-earth-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all" placeholder="Adınız Soyadınız" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-earth-700 uppercase tracking-widest">E-posta</label>
                        <input required type="email" className="w-full px-6 py-4 bg-white border border-earth-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all" placeholder="E-posta Adresiniz" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-earth-700 uppercase tracking-widest">Konu</label>
                      <input required type="text" className="w-full px-6 py-4 bg-white border border-earth-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all" placeholder="Mesaj Konusu" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-earth-700 uppercase tracking-widest">Mesajınız</label>
                      <textarea required rows={5} className="w-full px-6 py-4 bg-white border border-earth-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all resize-none" placeholder="Size nasıl yardımcı olabiliriz?"></textarea>
                    </div>
                    <button 
                      disabled={contactStatus === 'sending'}
                      className="w-full py-5 bg-earth-800 text-white rounded-2xl font-bold text-lg hover:bg-earth-900 transition-all shadow-xl disabled:opacity-50"
                    >
                      {contactStatus === 'sending' ? 'Gönderiliyor...' : 'Mesajı Gönder'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-earth-100 border-t border-earth-200 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6">
              <span className="text-3xl serif font-bold">Yörem06</span>
              <p className="text-earth-600 leading-relaxed">
                Doğanın kalbinden sofranıza, en taze ve katkısız köy ürünlerini ulaştırıyoruz. Sağlıklı nesiller için doğal beslenmeyi destekliyoruz.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-earth-900 uppercase tracking-widest mb-8">Hızlı Linkler</h4>
              <ul className="space-y-4 text-earth-600">
                {navItems.filter(item => item.id !== 'anasayfa').map(item => (
                  <li key={item.id}><a href={`#${item.id}`} className="hover:text-nature-600 transition-colors">{item.name}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-earth-900 uppercase tracking-widest mb-8">Kategoriler</h4>
              <ul className="space-y-4 text-earth-600">
                {['Bakliyat', 'Unlar', 'Kuruyemiş', 'Atıştırmalık'].map(item => (
                  <li key={item}><a href="#" className="hover:text-nature-600 transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-earth-900 uppercase tracking-widest mb-8">Bülten</h4>
              <p className="text-sm text-earth-600 mb-6">Yeni ürünler ve kampanyalardan haberdar olun.</p>
              {newsletterStatus === 'success' ? (
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-nature-600 font-bold text-sm"
                >
                  Kaydınız başarıyla oluşturuldu!
                </motion.p>
              ) : (
                <form className="flex gap-2" onSubmit={handleNewsletterSubmit}>
                  <input required type="email" className="flex-1 px-4 py-3 bg-white border border-earth-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-nature-500" placeholder="E-posta" />
                  <button type="submit" className="p-3 bg-earth-800 text-white rounded-xl hover:bg-earth-900 transition-all">
                    <ChevronRight size={20} />
                  </button>
                </form>
              )}
            </div>
          </div>
          <div className="pt-12 border-t border-earth-200 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-earth-500">
            <p>© 2026 Yörem06. Tüm hakları saklıdır.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-earth-900">Kullanım Koşulları</a>
              <a href="#" className="hover:text-earth-900">Gizlilik Politikası</a>
              <a href="#" className="hover:text-earth-900">KVKK Aydınlatma</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Cart Sidebar */}
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
        checkoutStatus={checkoutStatus}
      />

      {/* Auth Modal */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />

      {/* Checkout Modal */}
      <Checkout
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        onComplete={completeCheckout}
      />
    </div>
  );
}
