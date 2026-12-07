/**
 * Album price test (owner, 2026-12-07). Each browser is assigned one of three
 * price arms at random and keeps it, so a visitor sees the same prices on every
 * visit and is charged them at checkout. The server holds the actual prices
 * (backend shared/config/priceTest.ts) and stamps the arm on the event.
 *
 * ?arm=a|b|c in any URL forces an arm, for checking each one by hand.
 * Set ENABLED false (here and on the server) to end the test.
 */

export type PriceArm = 'a' | 'b' | 'c';

const ENABLED = true;
const ARMS: PriceArm[] = ['a', 'b', 'c'];
const STORAGE_KEY = 'mn-price-arm-2026-12';

// Mirrors the server: during the test a fixed ₪ coupon or gift card takes off
// at most 30% of the package price, so the quoted figure matches the charge.
const FIXED_COUPON_CAP = 0.3;

export const capFixedDiscount = (fixed: number, price: number): number =>
  getPriceArm() ? Math.min(fixed, Math.round(price * FIXED_COUPON_CAP)) : fixed;

const isArm = (v: unknown): v is PriceArm => typeof v === 'string' && (ARMS as string[]).includes(v);

let cached: PriceArm | undefined;

export const getPriceArm = (): PriceArm | undefined => {
  if (!ENABLED) return undefined;
  if (cached) return cached;

  let arm: PriceArm | undefined;
  try {
    const forced = new URLSearchParams(window.location.search).get('arm');
    if (isArm(forced)) arm = forced;
  } catch {
    /* no URL access */
  }
  if (!arm) {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (isArm(stored)) arm = stored;
    } catch {
      /* storage blocked */
    }
  }
  if (!arm) arm = ARMS[Math.floor(Math.random() * ARMS.length)];

  try {
    localStorage.setItem(STORAGE_KEY, arm);
  } catch {
    /* storage blocked: this page load still uses one arm */
  }
  cached = arm;

  // Tag the visitor in GA4 so users, signups and purchases split by arm.
  try {
    window.gtag?.('set', 'user_properties', { price_arm: arm });
  } catch {
    /* gtag blocked */
  }
  return arm;
};
