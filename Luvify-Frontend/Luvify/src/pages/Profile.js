import { getTelegramUser } from '../services/telegram.js';
import { openInfoModal } from '../components/BalanceModal.js';

export function renderProfilePage(container, { state, onNavigate }) {
  const user = getTelegramUser();
  const formatted = new Intl.NumberFormat('uz-UZ').format(state.balance);

  const menu = [
    { id: 'topup', label: 'Balansni to‘ldirish', icon: 'wallet' },
    { id: 'history', label: 'To‘lovlar tarixi', icon: 'receipt' },
    { id: 'support', label: 'Qo‘llab-quvvatlash', icon: 'circle-help' },
    { id: 'admin', label: 'Admin bilan bog‘lanish', icon: 'send' },
    { id: 'terms', label: 'Foydalanish shartlari', icon: 'file-text' },
    { id: 'privacy', label: 'Maxfiylik siyosati', icon: 'shield' }
  ];

  container.innerHTML = `
    <div class="page-enter">
      <div class="profile-card">
        <div class="profile-avatar">${user.initials}</div>
        <div>
          <h2 class="card-title" style="font-size: 1.15rem;">${user.name}</h2>
          <p style="font-size: 0.82rem; color: var(--text-muted);">${user.username}</p>
          ${user.isDemo ? `<span class="status-chip status-pending" style="margin-top: 4px;">Demo rejim</span>` : ''}
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-box">
          <div class="stat-val">${formatted}</div>
          <div class="stat-lbl">So‘m</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${state.credits}</div>
          <div class="stat-lbl">Kreditlar</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">2</div>
          <div class="stat-lbl">Buyurtmalar</div>
        </div>
      </div>

      <div class="menu-list">
        ${menu.map((m) => `
          <button class="menu-item" data-menu="${m.id}">
            <span class="menu-left">
              <i data-lucide="${m.icon}" class="icon" style="color: var(--pink-light)"></i>
              <span>${m.label}</span>
            </span>
            <i data-lucide="chevron-right" class="icon icon-sm" style="color: var(--text-subtle)"></i>
          </button>
        `).join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('[data-menu]').forEach((btn) => {
    btn.onclick = () => {
      const id = btn.dataset.menu;
      if (id === 'topup') return onNavigate('pricing');
      if (id === 'history') return openInfoModal('To‘lovlar tarixi', 'Hozircha tasdiqlangan to‘lovlar mavjud emas (demo rejim).');
      if (id === 'support' || id === 'admin') return openInfoModal('Qo‘llab-quvvatlash', 'Savollaringiz bo‘lsa Telegram orqali <strong>@LuvifyUzBot</strong> ga murojaat qiling.');
      if (id === 'terms') return openInfoModal('Foydalanish shartlari', 'Luvify.uz raqamli xotiralar va 3D animatsiyalar yaratish studiyasi.');
      if (id === 'privacy') return openInfoModal('Maxfiylik siyosati', 'Foydalanuvchi suratlari va ismlari uchinchi shaxslarga ulashilmaydi.');
    };
  });
}
