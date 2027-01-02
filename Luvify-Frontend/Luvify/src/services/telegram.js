export const tg = window.Telegram?.WebApp || null;

export const isTelegramEnv = Boolean(tg && tg.initData);

export function initTelegram() {
  if (!tg) return;
  try {
    tg.ready();
    tg.expand();
    tg.setHeaderColor?.('#080810');
    tg.setBackgroundColor?.('#080810');
  } catch (err) {
    console.warn('Telegram WebApp init warning:', err);
  }
}

export function haptic(type = 'light') {
  try {
    tg?.HapticFeedback?.impactOccurred?.(type);
  } catch (_) {}
}

export function getTelegramUser() {
  if (isTelegramEnv && tg.initDataUnsafe?.user) {
    const u = tg.initDataUnsafe.user;
    return {
      isDemo: false,
      id: u.id,
      name: [u.first_name, u.last_name].filter(Boolean).join(' '),
      username: u.username ? `@${u.username}` : 'Telegram foydalanuvchi',
      initials: (u.first_name?.[0] || 'L').toUpperCase()
    };
  }
  return {
    isDemo: true,
    id: 0,
    name: 'Demo Foydalanuvchi',
    username: '@luvify_demo',
    initials: 'L'
  };
}
