export function renderSkeletonCatalog() {
  return `
    <div class="catalog-grid">
      ${[1, 2, 3, 4].map(() => `
        <div class="template-card" style="height: 250px; opacity: 0.5;">
          <div style="height: 115px; background: var(--card-bg-strong);"></div>
          <div style="padding: 12px; display: flex; flex-direction: column; gap: 8px;">
            <div style="height: 14px; width: 70%; background: var(--card-bg-strong); border-radius: 6px;"></div>
            <div style="height: 10px; width: 95%; background: var(--card-bg-strong); border-radius: 6px;"></div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}
