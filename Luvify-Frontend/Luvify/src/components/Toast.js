import { createIcons, icons } from 'lucide';

export function showToast(message, iconName = 'sparkles') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<i data-lucide="${iconName}" class="icon icon-sm" style="color: var(--pink-primary)"></i><span>${message}</span>`;
  root.appendChild(el);
  createIcons({ icons, attrs: { class: 'icon icon-sm' } });

  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(-8px)';
    el.style.transition = 'all 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 3000);
}
