const NAV_ITEMS = [
  { id: 'home', label: 'Asosiy', icon: 'house' },
  { id: 'museum', label: 'Muzey', icon: 'gallery-vertical' },
  { id: 'orders', label: 'Buyurtmalarim', icon: 'layers' },
  { id: 'profile', label: 'Profil', icon: 'user-round' }
];

export function renderBottomNav({ activeRoute, onNavigate }) {
  const root = document.getElementById('bottom-nav-root');
  root.innerHTML = `
    <div class="bottom-nav-wrap">
      <nav class="bottom-nav" aria-label="Asosiy navigatsiya">
        ${NAV_ITEMS.map((item) => `
          <button
            class="nav-item ${activeRoute === item.id ? 'active' : ''}"
            data-route="${item.id}"
            aria-label="${item.label}"
            aria-current="${activeRoute === item.id ? 'page' : 'false'}"
            type="button">
            <i data-lucide="${item.icon}" class="icon" aria-hidden="true"></i>
            <span>${item.label}</span>
          </button>
        `).join('')}
      </nav>
    </div>
  `;

  root.querySelectorAll('.nav-item').forEach((button) => {
    button.onclick = () => onNavigate(button.dataset.route);
  });
}
