const KEY = 'luvify_state_v1';

const DEFAULT_STATE = {
  balance: 25000,
  credits: 5,
  route: 'home',
  orderTab: 'all',
  orders: null
};

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT_STATE };
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveState(patch) {
  const next = { ...loadState(), ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  return next;
}
