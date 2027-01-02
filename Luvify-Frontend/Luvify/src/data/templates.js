export const SERVICES = [
  {
    id: 'studio-3d',
    file: './assets/ilova/studio.html',
    audioFile: './assets/audio/Musiqa.mp3',
    title: '3D Yurak Studiyasi',
    description: 'Ismlaringizdan sehrli 3D yurak va romantik Reels yarating.',
    priceLabel: 'Bepul sinov / 10 000 so‘m',
    priceNumeric: 10000,
    status: 'Ommabop',
    isVip: false,
    available: true,
    preview: './assets/illustrations/preview-heart3d.svg',
    cta: 'Yaratish',
    category: 'video'
  },
  {
    id: 'love-me',
    file: './assets/ilova/loveme.html',
    audioFile: './assets/audio/loveme.mp3',
    title: 'Love Me',
    description: 'Ismingizni nafis romantik animatsiyaga aylantiring.',
    priceLabel: '10 000 so‘m',
    priceNumeric: 10000,
    status: 'Yangi',
    isVip: false,
    available: true,
    preview: './assets/illustrations/preview-loveme.svg',
    cta: 'Ko‘rish',
    category: 'video'
  },
  {
    id: 'birsavol',
    file: './assets/ilova/birsavol.html',
    title: 'Bir savol',
    description: 'Yaqin insoningizga kichik, esda qolarli savol yuboring.',
    priceLabel: 'Bepul',
    priceNumeric: 0,
    status: 'Ommabop',
    isVip: false,
    available: true,
    preview: './assets/illustrations/preview-loveme.svg',
    cta: 'Boshlash',
    category: 'interactive'
  },
  {
    id: 'maktub',
    file: null,
    title: 'Maxsus Maktub',
    description: 'Yurakdan chiqqan so‘zlarni unutilmas maktubga aylantiring.',
    priceLabel: '15 000 so‘m',
    priceNumeric: 15000,
    status: 'Tez kunda',
    isVip: false,
    available: false,
    preview: './assets/illustrations/preview-maktub.svg',
    cta: 'Tez kunda',
    category: 'maktub'
  },
  {
    id: 'museum-3d',
    file: null,
    title: 'Sevishganlar Muzeyi',
    description: 'Juftlik xotiralari saqlanadigan sehrli 3D xona.',
    priceLabel: '35 000 so‘m',
    priceNumeric: 35000,
    status: 'Tez kunda · VIP',
    isVip: true,
    available: false,
    preview: './assets/illustrations/preview-museum.svg',
    cta: 'VIP haqida',
    category: 'muzey'
  }
];

export const PRICING_PLANS = [
  {
    id: 'single',
    name: 'Bitta video',
    price: 10000,
    priceLabel: '10 000 so‘m',
    credits: 1,
    desc: 'Bitta 3D romantik video yoki ism animatsiyasi uchun ideal.',
    discount: null,
    featured: false,
    vip: false
  },
  {
    id: 'couple',
    name: 'Juftlik paketi',
    price: 45000,
    priceLabel: '45 000 so‘m',
    credits: 5,
    desc: 'Bayramlar va maxsus kunlar uchun 5 ta ijodiy loyiha.',
    discount: '-10% tejash',
    featured: true,
    vip: false
  },
  {
    id: 'vip',
    name: 'VIP paket',
    price: 80000,
    priceLabel: '80 000 so‘m',
    credits: 10,
    desc: 'Eng foydali paket: ustuvor render va VIP qo‘llab-quvvatlash.',
    discount: '-20% tejash',
    featured: false,
    vip: true
  }
];

export const DEMO_ORDERS = [
  {
    id: 'ord-101',
    title: 'Marjon · 3D Yurak Reels',
    type: 'video',
    date: '02.01.2027',
    status: 'ready',
    statusLabel: 'Tayyor',
    preview: './assets/illustrations/preview-heart3d.svg'
  },
  {
    id: 'ord-102',
    title: 'Munisa · Sevgi Maktubi',
    type: 'maktub',
    date: '01.01.2027',
    status: 'progress',
    statusLabel: 'Jarayonda',
    preview: './assets/illustrations/preview-maktub.svg'
  }
];
