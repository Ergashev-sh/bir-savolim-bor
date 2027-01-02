export function renderHeroBanner() {
  return `
    <section class="hero-banner">
      <div class="hero-grid">
        <div>
          <span class="hero-badge">
            <i data-lucide="sparkles" class="icon icon-sm"></i>
            Premium 3D Studiya
          </span>
          <h1 class="hero-title">Sevgingizni unutilmas hikoyaga aylantiring <span class="hero-heart-inline">❤️</span></h1>
          <p class="hero-desc">
            Ismlar va suratlaringizdan sehrli 3D romantik videolar va raqamli xotiralar yarating.
          </p>
        </div>
        <div>
          <img src="./assets/illustrations/hero-heart.svg" alt="3D Romantik Yurak" class="hero-art" />
        </div>
      </div>

      <div class="hero-actions">
        <button class="btn btn-primary" id="hero-start-btn">
          <span>Yaratishni boshlash</span>
          <i data-lucide="arrow-right" class="icon icon-sm"></i>
        </button>
        <button class="btn btn-glass" id="hero-explore-btn">
          Imkoniyatlarni ko‘rish
        </button>
      </div>
    </section>
  `;
}
