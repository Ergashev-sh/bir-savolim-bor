const DESKTOP_LINKS = [
  { id: 'home', label: 'Xizmatlar' },
  { id: 'museum', label: 'Muzey' },
  { id: 'orders', label: 'Buyurtmalarim' },
  { id: 'profile', label: 'Profil' }
];

export function renderHeader({ balance, activeRoute = 'home', onNavigate, onOpenTopUp }) {
  const root = document.getElementById('header-root');
  const formatted = new Intl.NumberFormat('uz-UZ').format(balance);

  root.innerHTML = `
    <header class="app-header" id="app-header">
      <div class="brand-group" id="brand-home-btn" role="button" tabindex="0" aria-label="Bosh sahifaga qaytish">
        <div class="brand-logo-wrap">
          <img src="./assets/icons/luvify-logo.svg" alt="Luvify.uz" class="brand-logo-img" />
        </div>
        <span class="brand-tagline">3D Izhor Studiyasi</span>
      </div>

      <nav class="desktop-nav" aria-label="Desktop navigatsiya">
        ${DESKTOP_LINKS.map((item) => `
          <button class="desktop-nav-link ${activeRoute === item.id ? 'active' : ''}"
            data-desktop-route="${item.id}" ${activeRoute === item.id ? 'aria-current="page"' : ''}>
            ${item.label}
          </button>
        `).join('')}
        <a class="desktop-nav-link" href="https://t.me/LuvifyUzBot" target="_blank" rel="noopener noreferrer">
          Qo‘llab-quvvatlash
        </a>
      </nav>

      <div class="header-actions">
        <div class="header-balance">
          <span class="balance-value" title="Balansingiz">
            <span aria-hidden="true">💎</span> ${formatted} so‘m
          </span>
          <button class="balance-add-btn" id="header-topup-btn" aria-label="Balansni to‘ldirish">
            <i data-lucide="plus" class="icon icon-sm"></i>
          </button>
        </div>
        <button class="header-avatar" id="header-profile-btn" aria-label="Profilga o‘tish" title="Profil">
          <i data-lucide="user-round" class="icon"></i>
        </button>
      </div>
    </header>
  `;

  root.querySelector('#brand-home-btn').onclick = () => onNavigate('home');
  root.querySelector('#brand-home-btn').onkeydown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') onNavigate('home');
  };
  root.querySelector('#header-topup-btn').onclick = onOpenTopUp;
  root.querySelector('#header-profile-btn').onclick = () => onNavigate('profile');
  root.querySelectorAll('[data-desktop-route]').forEach((button) => {
    button.onclick = () => onNavigate(button.dataset.desktopRoute);
  });
}
