# Luvify.uz — 3D Izhor Studiyasi

Luvify.uz (@LuvifyUzBot) Telegram Mini App uchun premium, romantik va zamonaviy frontend loyihasi.

## Texnologiyalar
- HTML5, CSS3 (Variables, Glassmorphism, Responsive Mobile-first)
- JavaScript ES Modules
- Vite
- Lucide Icons
- Telegram WebApp SDK

## O‘rnatish va ishga tushirish
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

Build natijasi `dist/` papkasida yaratiladi. Vite konfiguratsiyasi repozitoriy ildizidagi mavjud `studio.html`, `loveme.html`, `birsavol.html` sahifalarini va `Musiqa.mp3`, `loveme.mp3` audio fayllarini nusxalaydi; original fayllar joyida qoladi. Audio nusxalari `dist/assets/audio/` ichiga ham joylanadi. Studio sahifasining mavjud `./Musiqa.mp3` manzili saqlanadi.

## Xizmatlar holati
- 3D Yurak Studiyasi → `studio.html`
- Love Me → `loveme.html`
- Bir savol → `birsavol.html`
- Maxsus Maktub → hozircha mavjud emas; tugma o‘chirilgan va “Tez kunda” deb ko‘rsatiladi.
- Sevishganlar Muzeyi → “Tez kunda · VIP”.

Standalone sahifalardagi “ONLY FOR YOU” / bosh sahifa havolalari `./` orqali Luvify bosh sahifasiga qaytadi.

## Telegram integratsiyasi va Demo rejim
Ilova Telegram WebApp SDK mavjud bo‘lganda foydalanuvchi ma’lumotlari va haptic feedback’dan foydalanadi. Oddiy brauzerda ochilganda esa **Demo rejim** avtomatik faollashadi.
