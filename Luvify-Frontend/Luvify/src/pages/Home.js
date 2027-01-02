import { SERVICES } from '../data/templates.js';
import { renderHeroBanner } from '../components/HeroBanner.js';
import { renderTemplateCard } from '../components/TemplateCard.js';
import { showToast } from '../components/Toast.js';

export function renderHomePage(container, { onNavigate }) {
  container.innerHTML = `
    <div class="page-enter">
      ${renderHeroBanner()}

      <section id="catalog-section">
        <div class="section-header">
          <h2 class="section-title">Sevgi uchun yaratilganlar</h2>
          <p class="section-subtitle">O‘zingizga yoqqan uslubni tanlang.</p>
        </div>
        <div class="catalog-grid">
          ${SERVICES.map(renderTemplateCard).join('')}
        </div>
      </section>
    </div>
  `;

  container.querySelector('#hero-start-btn').onclick = () => {
    container.querySelector('#catalog-section').scrollIntoView({ behavior: 'smooth' });
  };
  container.querySelector('#hero-explore-btn').onclick = () => onNavigate('pricing');

  container.querySelectorAll('[data-open-service]').forEach((btn) => {
    btn.onclick = () => {
      const id = btn.dataset.openService;
      const service = SERVICES.find((s) => s.id === id);
      if (!service) return;
      if (!service.available) {
        onNavigate('museum');
        return;
      }
      showToast(`${service.title} (${service.file}) — demo rejimda ochilmoqda ✨`, 'heart');
    };
  });
}
