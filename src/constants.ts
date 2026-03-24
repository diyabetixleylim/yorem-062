export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  unit: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Reward {
  id: number;
  label: string;
  probability: number; // 0 to 1
  color: string;
  productId?: string;
  quantity?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Çömlekçatlatan Pirinç',
    description: 'Geleneksel yöntemlerle kurutulmuş, iri taneli ve lezzetli köy pirinci.',
    price: 125,
    unit: '1 KG',
    category: 'Bakliyat',
    images: [
      'https://storage.googleapis.com/static.miraibot.ai/applet-assets/ais-dev-y4iurceuvsatjvybwxwqso-437035959563/image-1742810847521.png',
      'https://storage.googleapis.com/static.miraibot.ai/applet-assets/ais-dev-y4iurceuvsatjvybwxwqso-437035959563/image-1742810848987.png',
      'https://storage.googleapis.com/static.miraibot.ai/applet-assets/ais-dev-y4iurceuvsatjvybwxwqso-437035959563/image-1742810850257.png'
    ]
  },
  {
    id: '2',
    name: 'Ev Yapımı Erişte',
    description: 'Bol yumurtalı, elde kesilmiş geleneksel köy eriştesi.',
    price: 250,
    unit: '1 KG',
    category: 'Hamur İşi',
    images: [
      'https://picsum.photos/seed/pasta1/600/600',
      'https://picsum.photos/seed/pasta2/600/600',
      'https://picsum.photos/seed/pasta3/600/600'
    ]
  },
  {
    id: '3',
    name: 'Pilavlık Köy Bulguru',
    description: 'Taş değirmende öğütülmüş, doğal ve besleyici köy bulguru.',
    price: 85,
    unit: '1 KG',
    category: 'Bakliyat',
    images: [
      'https://picsum.photos/seed/bulgur1/600/600',
      'https://picsum.photos/seed/bulgur2/600/600',
      'https://picsum.photos/seed/bulgur3/600/600'
    ]
  },
  {
    id: '4',
    name: 'Hanımteni Şeker Fasulyesi',
    description: 'İspir yöresinden, çabuk pişen ve ağızda dağılan özel fasulye.',
    price: 480,
    unit: '1 KG',
    category: 'Bakliyat',
    images: [
      'https://picsum.photos/seed/beans1/600/600',
      'https://picsum.photos/seed/beans2/600/600',
      'https://picsum.photos/seed/beans3/600/600'
    ]
  },
  {
    id: '5',
    name: 'Gökçe Nohut',
    description: 'Yerli tohum, ilaçsız tarım ile yetiştirilmiş iri taneli nohut.',
    price: 195,
    unit: '1 KG',
    category: 'Bakliyat',
    images: [
      'https://picsum.photos/seed/chickpeas1/600/600',
      'https://picsum.photos/seed/chickpeas2/600/600',
      'https://picsum.photos/seed/chickpeas3/600/600'
    ]
  },
  {
    id: '6',
    name: 'Yerli Barbunya',
    description: 'Taze hasat, güneş altında kurutulmuş doğal barbunya.',
    price: 275,
    unit: '1 KG',
    category: 'Bakliyat',
    images: [
      'https://picsum.photos/seed/barbunya1/600/600',
      'https://picsum.photos/seed/barbunya2/600/600',
      'https://picsum.photos/seed/barbunya3/600/600'
    ]
  },
  {
    id: '7',
    name: 'Doğal Çalı Fasülye',
    description: 'Geleneksel yöntemlerle yetiştirilmiş, lezzetli doğal çalı fasülye.',
    price: 250,
    unit: '1 KG',
    category: 'Bakliyat',
    images: [
      'https://picsum.photos/seed/greenbeans1/600/600',
      'https://picsum.photos/seed/greenbeans2/600/600',
      'https://picsum.photos/seed/greenbeans3/600/600'
    ]
  },
  {
    id: '8',
    name: '5 KG Tam Buğday Unu',
    description: 'Ruşeymi ve kepeği içinde, besin değeri yüksek tam un.',
    price: 425,
    unit: '5 KG',
    category: 'Unlar',
    images: [
      'https://picsum.photos/seed/flour1a/600/600',
      'https://picsum.photos/seed/flour1b/600/600',
      'https://picsum.photos/seed/flour1c/600/600'
    ]
  },
  {
    id: '9',
    name: '5 KG Beyaz Un',
    description: 'Hiçbir beyazlatıcı içermeyen, doğal buğdaydan elde edilen un.',
    price: 425,
    unit: '5 KG',
    category: 'Unlar',
    images: [
      'https://picsum.photos/seed/flour2a/600/600',
      'https://picsum.photos/seed/flour2b/600/600',
      'https://picsum.photos/seed/flour2c/600/600'
    ]
  },
  {
    id: '10',
    name: 'Yerli Yeşil Mercimek',
    description: 'Yüksek proteinli, yerli üretim besleyici yeşil mercimek.',
    price: 250,
    unit: '1 KG',
    category: 'Bakliyat',
    images: [
      'https://picsum.photos/seed/lentils1/600/600',
      'https://picsum.photos/seed/lentils2/600/600',
      'https://picsum.photos/seed/lentils3/600/600'
    ]
  },
  {
    id: '11',
    name: 'Hakiki Köy Cevizi',
    description: 'İnce kabuklu, dolgun içli ve yağlı yerli ceviz.',
    price: 475,
    unit: '1 KG',
    category: 'Kuruyemiş',
    images: [
      'https://picsum.photos/seed/walnuts1/600/600',
      'https://picsum.photos/seed/walnuts2/600/600',
      'https://picsum.photos/seed/walnuts3/600/600'
    ]
  },
  {
    id: '12',
    name: 'Yeni Börülce',
    description: 'Ege yöresinden taze hasat edilmiş kuru börülce.',
    price: 280,
    unit: '1 KG',
    category: 'Bakliyat',
    images: [
      'https://picsum.photos/seed/borulce1/600/600',
      'https://picsum.photos/seed/borulce2/600/600',
      'https://picsum.photos/seed/borulce3/600/600'
    ]
  }
];

export const REWARDS: Reward[] = [
  { id: 1, label: '1 KG Pilavlık Köy Bulguru', probability: 0.35, color: '#9c8366', productId: '3', quantity: 1 },
  { id: 2, label: '1 KG Bulgur', probability: 0.20, color: '#7d6851', productId: '3', quantity: 1 },
  { id: 3, label: '1 KG Çömlekçatlatan Pirinç', probability: 0.13, color: '#b8a38a', productId: '1', quantity: 1 },
  { id: 4, label: '1 KG Ev Yapımı Erişte', probability: 0.12, color: '#718d66', productId: '2', quantity: 1 },
  { id: 5, label: '1 KG Doğal Çalı Fasülye', probability: 0.12, color: '#58704f', productId: '7', quantity: 1 },
  { id: 6, label: '5 KG Tam Buğday Unu', probability: 0.05, color: '#44563d', productId: '8', quantity: 1 },
  { id: 7, label: 'Ücretsiz Kargo', probability: 0.02, color: '#241d17' },
  { id: 8, label: '300 TL İndirim', probability: 0.01, color: '#f27d26' },
];
