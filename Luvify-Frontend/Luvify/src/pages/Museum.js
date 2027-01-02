export function renderMuseumPage(container, { onNavigate }) {
  container.innerHTML = `
    <div class="page-enter">
      <div class="section-header">
        <h2 class="section-title">Sevishganlar Muzeyi 🐧</h2>
        <p class="section-subtitle">Juftlik xotiralari saqlanadigan sehrli 3D xona</p>
      </div>

      <div class="template-card" style="margin-bottom: 16px;">
        <div class="card-preview">
          <img src="./assets/illustrations/preview-museum.svg" alt="Sevishganlar Muzeyi 3D" />
          <span class="card-status-badge vip">Tez kunda · VIP</span>
        </div>
        <div class="card-body" style="padding: 16px;">
          <h3 class="card-title" style="font-size: 1.2rem;">Shaxsiy 3D Galereya</h3>
          <p class="card-desc" style="font-size: 0.84rem; margin: 4px 0 10px;">
            Devorlardagi ramkalarda sizning suratlaringiz, iliq chiroqlar, fon musiqasi va xona bo‘ylab aylanib yuruvchi pingvin hamrohligida unutilmas raqamli xotira xonasi.
          </p>
          <div class="card-price gold" style="font-size: 0.9rem; margin-bottom: 10px;">Narx: 35 000 so‘m</div>
          <button class="btn btn-gold btn-block" id="museum-vip-btn">
            <i data-lucide="crown" class="icon icon-sm"></i>
            <span>VIP tariflarni ko‘rish</span>
          </button>
        </div>
      </div>
    </div>
  `;

  container.querySelector('#museum-vip-btn').onclick = () => onNavigate('pricing');
}
