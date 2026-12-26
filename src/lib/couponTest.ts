/**
 * Coupon-size test for the "הטבה לזוגות" Meta ads (owner, 2026-12-09).
 *
 * The ads link to /?promo=zugot. Each browser that arrives that way is given
 * one of three discounts at random and keeps it, so a visitor always sees the
 * same code. The codes are real coupons in the admin (ZUGOT10/15/25, ending
 * 31.1.2027, extended from 31.12 by the owner on 2026-12-26), so each code's usedCount there is the purchase count per arm.
 * The arm also rides on every conversion event (see track.ts) and is set as a
 * GA4 user property, so visits and signups split by arm too.
 *
 * ?carm=10|15|25 forces an arm, for checking each one by hand.
 */

export type CouponArm = '10' | '15' | '25';

export const COUPON_TEST_PROMO = 'zugot';
const ARMS: CouponArm[] = ['10', '15', '25'];
const STORAGE_KEY = 'mn-coupon-arm-2026-12';
export const COUPON_TEST_ENDS = new Date('2027-02-01T00:00:00+02:00');

const isArm = (v: unknown): v is CouponArm => typeof v === 'string' && (ARMS as string[]).includes(v);

/** The arm this browser already has, without assigning one. */
export const readCouponArm = (): CouponArm | undefined => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isArm(stored) ? stored : undefined;
  } catch {
    return undefined;
  }
};

/** Assigns (once) and returns this browser's arm. Call only for ?promo=zugot visitors. */
export const assignCouponArm = (): CouponArm => {
  let arm: CouponArm | undefined;
  try {
    const forced = new URLSearchParams(window.location.search).get('carm');
    if (isArm(forced)) arm = forced;
  } catch {
    /* no URL access */
  }
  if (!arm) arm = readCouponArm();
  if (!arm) arm = ARMS[Math.floor(Math.random() * ARMS.length)];
  try {
    localStorage.setItem(STORAGE_KEY, arm);
  } catch {
    /* storage blocked: this page load still uses one arm */
  }
  try {
    window.gtag?.('set', 'user_properties', { coupon_arm: arm });
  } catch {
    /* gtag blocked */
  }
  return arm;
};
