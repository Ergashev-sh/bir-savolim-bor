export function renderHeader({ balance, onNavigate, onOpenTopUp }) {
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

      <div class="header-balance">
        <span class="balance-value" title="Balansingiz">
          <span aria-hidden="true">💎</span> ${formatted} so‘m
        </span>
        <button class="balance-add-btn" id="header-topup-btn" aria-label="Balansni to‘ldirish">
          <i data-lucide="plus" class="icon icon-sm"></i>
        </button>
      </div>
    </header>
  `;

  root.querySelector('#brand-home-btn').onclick = () => onNavigate('home');
  root.querySelector('#header-topup-btn').onclick = onOpenTopUp;
}
