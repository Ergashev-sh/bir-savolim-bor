import { DEMO_ORDERS } from '../data/templates.js';
import { showToast } from '../components/Toast.js';

const TABS = [
  { id: 'all', label: 'Barchasi' },
  { id: 'video', label: 'Videolar' },
  { id: 'maktub', label: 'Maktublar' },
  { id: 'muzey', label: 'Muzeylar' }
];

export function renderOrdersPage(container, { state, onUpdateTab, onNavigate }) {
  const list = state.orders ?? DEMO_ORDERS;
  const filtered = state.orderTab === 'all'
    ? list
    : list.filter((o) => o.type === state.orderTab);

  container.innerHTML = `
    <div class="page-enter">
      <div class="section-header">
        <h2 class="section-title">Mening ijodlarim</h2>
        <p class="section-subtitle">Barcha yaratilgan video, maktub va xotiralaringiz</p>
      </div>

      <div class="tabs-row" role="tablist">
        ${TABS.map((t) => `
          <button class="tab-btn ${state.orderTab === t.id ? 'active' : ''}" data-tab="${t.id}" role="tab">
            ${t.label}
          </button>
        `).join('')}
      </div>

      ${filtered.length === 0 ? `
        <div class="empty-state">
          <div class="empty-emoji">✨</div>
          <h3 class="card-title" style="margin-bottom: 6px;">Hali ijodlaringiz yo‘q</h3>
          <p class="card-desc" style="margin-bottom: 16px;">Birgalikda ilk hikoyangizni yarating.</p>
          <button class="btn btn-primary" id="empty-start-btn">Yaratishni boshlash</button>
        </div>
      ` : filtered.map((order) => `
        <article class="order-card">
          <img src="${order.preview}" alt="${order.title}" class="order-thumb" />
          <div class="order-info">
            <span class="status-chip status-${order.status}">${order.statusLabel}</span>
            <h3 class="card-title" style="font-size: 0.92rem;">${order.title}</h3>
            <span style="font-size: 0.72rem; color: var(--text-subtle);">${order.date}</span>
            ${order.status === 'ready' ? `
              <div style="display: flex; gap: 6px; margin-top: 6px;">
                <button class="btn btn-primary btn-sm" data-action="download" data-id="${order.id}">
                  <i data-lucide="download" class="icon icon-sm"></i>
                  <span>Yuklash</span>
                </button>
                <button class="btn btn-glass btn-sm" data-action="share" data-id="${order.id}">
                  <i data-lucide="share-2" class="icon icon-sm"></i>
                  <span>Ulashish</span>
                </button>
              </div>
            ` : ''}
          </div>
        </article>
      `).join('')}
    </div>
  `;

  container.querySelectorAll('.tab-btn').forEach((b) => {
    b.onclick = () => onUpdateTab(b.dataset.tab);
  });

  const emptyBtn = container.querySelector('#empty-start-btn');
  if (emptyBtn) emptyBtn.onclick = () => onNavigate('home');

  container.querySelectorAll('[data-action]').forEach((btn) => {
    btn.onclick = () => {
      const act = btn.dataset.action === 'download' ? 'Yuklab olish (demo)' : 'Ulashish havolasi nusxalandi';
      showToast(act, btn.dataset.action === 'download' ? 'download' : 'share-2');
    };
  });
}
