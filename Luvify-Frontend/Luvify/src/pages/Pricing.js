import { PRICING_PLANS } from '../data/templates.js';
import { openPaymentModal } from '../components/BalanceModal.js';

export function renderPricingPage(container, { state }) {
  const formatted = new Intl.NumberFormat('uz-UZ').format(state.balance);
  container.innerHTML = `
    <div class="page-enter">
      <div class="section-header">
        <h2 class="section-title">Balansingiz</h2>
        <p class="section-subtitle">O‘zingizga mos kredit paketini tanlang</p>
      </div>

      <div class="balance-hero-card">
        <div>
          <span style="font-size: 0.78rem; color: var(--text-muted);">Joriy balans</span>
          <div class="balance-big">${formatted} so‘m</div>
        </div>
        <span style="font-size: 0.85rem; font-weight: 700; color: var(--pink-light);">💎 ${state.credits} kredit</span>
      </div>

      <div class="pricing-list">
        ${PRICING_PLANS.map((plan) => `
          <div class="pricing-card ${plan.featured ? 'featured' : ''} ${plan.vip ? 'vip' : ''}">
            ${plan.discount ? `<span class="discount-pill ${plan.vip ? 'gold' : ''}">${plan.discount}</span>` : ''}
            <h3 class="card-title" style="font-size: 1.12rem; margin-bottom: 4px;">${plan.name}</h3>
            <div style="font-size: 1.25rem; font-weight: 800; color: ${plan.vip ? 'var(--gold-light)' : 'var(--pink-light)'}; margin-bottom: 4px;">
              ${plan.priceLabel} · <span style="font-size: 0.85rem; color: var(--text-soft);">${plan.credits} kredit</span>
            </div>
            <p class="card-desc" style="font-size: 0.8rem; margin-bottom: 12px;">${plan.desc}</p>
            <button class="btn ${plan.vip ? 'btn-gold' : 'btn-primary'} btn-block" data-select-plan="${plan.id}">
              <span>Tanlash</span>
              <i data-lucide="arrow-right" class="icon icon-sm"></i>
            </button>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('[data-select-plan]').forEach((btn) => {
    btn.onclick = () => {
      const plan = PRICING_PLANS.find((p) => p.id === btn.dataset.selectPlan);
      if (plan) openPaymentModal(plan);
    };
  });
}
