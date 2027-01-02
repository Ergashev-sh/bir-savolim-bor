export function renderTemplateCard(service) {
  const disabled = !service.available || !service.file;

  return `
    <article class="template-card" data-service-id="${service.id}">
      <div class="card-preview">
        <img src="${service.preview}" alt="${service.title}" loading="lazy" />
        <span class="card-status-badge ${service.isVip ? 'vip' : ''}">
          ${service.status}
        </span>
      </div>
      <div class="card-body">
        <h3 class="card-title">${service.title}</h3>
        <p class="card-desc">${service.description}</p>
        <div class="card-price ${service.isVip ? 'gold' : ''}">${service.priceLabel}</div>
        <button
          class="btn ${service.isVip ? 'btn-gold' : 'btn-primary'} btn-sm btn-block"
          data-open-service="${service.id}"
          ${disabled ? 'disabled aria-disabled="true"' : ''}
          style="margin-top: 6px;"
        >
          <span>${service.cta}</span>
          <i data-lucide="${disabled ? 'clock' : (service.isVip ? 'crown' : 'arrow-right')}" class="icon icon-sm"></i>
        </button>
      </div>
    </article>
  `;
}
