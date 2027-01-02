import './styles/variables.css';
import './styles/reset.css';
import './styles/global.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/animations.css';
import './styles/responsive.css';

import { createIcons, icons } from 'lucide';
import { initTelegram, haptic } from './services/telegram.js';
import { loadState, saveState } from './services/storage.js';
import { renderHeader } from './components/Header.js';
import { renderBottomNav } from './components/BottomNavigation.js';
import { renderHomePage } from './pages/Home.js';
import { renderMuseumPage } from './pages/Museum.js';
import { renderOrdersPage } from './pages/Orders.js';
import { renderProfilePage } from './pages/Profile.js';
import { renderPricingPage } from './pages/Pricing.js';

let state = loadState();

function initParticles() {
  const layer = document.getElementById('particles-layer');
  if (!layer) return;
  for (let i = 0; i < 16; i++) {
    const p = document.createElement('span');
    p.className = 'particle';
    const size = 2 + Math.random() * 4;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.top = `${15 + Math.random() * 80}%`;
    p.style.setProperty('--dur', `${8 + Math.random() * 10}s`);
    p.style.setProperty('--delay', `${Math.random() * 6}s`);
    if (i % 3 === 0) p.style.background = '#E8C47A';
    layer.appendChild(p);
  }
}

function navigate(route) {
  haptic('light');
  state = saveState({ route });
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateOrderTab(tab) {
  state = saveState({ orderTab: tab });
  renderApp();
}

function renderApp() {
  renderHeader({
    balance: state.balance,
    activeRoute: state.route === 'pricing' ? 'profile' : state.route,
    onNavigate: navigate,
    onOpenTopUp: () => navigate('pricing')
  });

  renderBottomNav({
    activeRoute: state.route === 'pricing' ? 'profile' : state.route,
    onNavigate: navigate
  });

  const main = document.getElementById('main-content');
  const ctx = { state, onNavigate: navigate, onUpdateTab: updateOrderTab };

  switch (state.route) {
    case 'museum':
      renderMuseumPage(main, ctx);
      break;
    case 'orders':
      renderOrdersPage(main, ctx);
      break;
    case 'profile':
      renderProfilePage(main, ctx);
      break;
    case 'pricing':
      renderPricingPage(main, ctx);
      break;
    default:
      renderHomePage(main, ctx);
  }

  createIcons({ icons });
}

window.addEventListener('scroll', () => {
  const header = document.getElementById('app-header');
  if (header) header.classList.toggle('scrolled', window.scrollY > 24);
}, { passive: true });

initTelegram();
initParticles();
renderApp();
