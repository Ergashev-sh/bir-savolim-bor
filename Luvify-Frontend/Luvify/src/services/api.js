/**
 * Luvify API Service Layer (Demo + Production-ready)
 * Eslatma: Haqiqiy backend ulanganda VITE_DEMO_MODE=false qilinadi
 * va Telegram initData server tomonida tekshiriladi.
 */
export async function createPaymentOrder(plan) {
  await new Promise((r) => setTimeout(r, 450));
  return {
    ok: true,
    isDemo: true,
    orderId: `LVF-${Math.floor(100000 + Math.random() * 900000)}`,
    plan,
    status: 'pending',
    statusLabel: 'Kutilmoqda',
    message: 'Demo rejim: haqiqiy to‘lov backendi hali ulanmagan.'
  };
}
