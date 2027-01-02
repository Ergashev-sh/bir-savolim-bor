import { createIcons, icons } from 'lucide';
import { createPaymentOrder } from '../services/api.js';

export function closeModal() {
  const root = document.getElementById('modal-root');
  if (root) root.innerHTML = '';
}

export function openPaymentModal(plan) {
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" id="modal-backdrop">
      <div class="modal-sheet" role="dialog" aria-modal="true" aria-labelledby="pay-modal-title">
        <div class="modal-header">
          <h2 class="modal-title" id="pay-modal-title">To‘lov ma’lumotlari</h2>
          <button class="btn btn-glass btn-sm" id="modal-close-btn" aria-label="Yopish">
            <i data-lucide="x" class="icon icon-sm"></i>
          </button>
        </div>
        <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 14px;">
          Tanlangan tarif: <strong>${plan.name}</strong> — <span style="color: var(--pink-light); font-weight: 700;">${plan.priceLabel}</span> (${plan.credits} kredit)
        </p>
        <div style="background: var(--card-bg); border: 1px solid var(--border-subtle); border-radius: 14px; padding: 14px; font-size: 0.8rem; color: var(--text-muted); margin-bottom: 16px;">
          <div style="margin-bottom: 6px; color: var(--text-primary); font-weight: 700;">To‘lov bosqichlari:</div>
          1. Buyurtma yaratish<br/>
          2. Telegram orqali to‘lov ma’lumotlarini olish<br/>
          3. Chekni yuborish va admin tasdig‘ini kutish
        </div>
        <div id="payment-result-box" style="margin-bottom: 12px;"></div>
        <button class="btn btn-primary btn-block" id="create-order-btn">
          <span>Buyurtma yaratish</span>
          <i data-lucide="wallet" class="icon icon-sm"></i>
        </button>
      </div>
    </div>
  `;
  createIcons({ icons, attrs: { class: 'icon icon-sm' } });

  root.querySelector('#modal-close-btn').onclick = closeModal;
  root.querySelector('#modal-backdrop').onclick = (e) => {
    if (e.target.id === 'modal-backdrop') closeModal();
  };

  root.querySelector('#create-order-btn').onclick = async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    btn.innerHTML = '<span>Yaratilmoqda...</span>';
    const res = await createPaymentOrder(plan);
    const box = root.querySelector('#payment-result-box');
    box.innerHTML = `
      <div style="padding: 12px; border-radius: 12px; background: rgba(232,196,122,0.12); border: 1px solid var(--border-gold); font-size: 0.78rem; color: var(--gold-light);">
        <strong>Buyurtma: ${res.orderId} (${res.statusLabel})</strong><br/>
        ${res.message}
      </div>
    `;
    btn.innerHTML = '<span>Chek yuborish (@LuvifyUzBot)</span>';
    btn.disabled = false;
  };
}

export function openInfoModal(title, bodyHtml) {
  const root = document.getElementById('modal-root');
  root.innerHTML = `
    <div class="modal-backdrop" id="modal-backdrop">
      <div class="modal-sheet" role="dialog" aria-modal="true">
        <div class="modal-header">
          <h2 class="modal-title">${title}</h2>
          <button class="btn btn-glass btn-sm" id="modal-close-btn" aria-label="Yopish">
            <i data-lucide="x" class="icon icon-sm"></i>
          </button>
        </div>
        <div style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.55; margin-bottom: 16px;">
          ${bodyHtml}
        </div>
        <button class="btn btn-primary btn-block" id="modal-ok-btn">Tushunarli</button>
      </div>
    </div>
  `;
  createIcons({ icons, attrs: { class: 'icon icon-sm' } });
  root.querySelector('#modal-close-btn').onclick = closeModal;
  root.querySelector('#modal-ok-btn').onclick = closeModal;
  root.querySelector('#modal-backdrop').onclick = (e) => {
    if (e.target.id === 'modal-backdrop') closeModal();
  };
}
