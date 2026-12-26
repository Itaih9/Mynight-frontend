/**
 * Conversion events for the Meta Pixel and GA4 (both loaded in index.html).
 *
 * Before this, both only ever saw PageView, so an ad campaign could optimise
 * for clicks and nothing else. Each helper sends the Meta standard event and
 * its GA4 recommended twin, so either platform can bid on real outcomes.
 *
 * Every call is fire-and-forget: a blocked pixel (ad blocker, consent) must
 * never break signup or checkout, so nothing here throws.
 */

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
    gtag?: (...args: any[]) => void;
  }
}

import { getPriceArm } from './priceTest';
import { readCouponArm } from './couponTest';

const CURRENCY = 'ILS';

const send = (
  metaEvent: string,
  gaEvent: string,
  params: Record<string, unknown> = {},
  opts: { eventId?: string } = {},
) => {
  // Every conversion carries the price-test arm, so results split by price.
  // And the coupon-test arm, for visitors who came through ?promo=zugot.
  const couponArm = readCouponArm();
  params = { ...params, price_arm: getPriceArm(), ...(couponArm ? { coupon_arm: couponArm } : {}) };
  try {
    if (opts.eventId) window.fbq?.('track', metaEvent, params, { eventID: opts.eventId });
    else window.fbq?.('track', metaEvent, params);
  } catch {
    /* pixel blocked or not loaded */
  }
  try {
    window.gtag?.('event', gaEvent, params);
  } catch {
    /* gtag blocked or not loaded */
  }
};

/** Couple finished signup (account + event created). */
export const trackSignup = (packageName?: string) =>
  send('CompleteRegistration', 'sign_up', { content_name: packageName, method: 'phone' });

/** Someone asked to be contacted (lead form). */
export const trackLead = (source: string) =>
  send('Lead', 'generate_lead', { content_name: source });

/** Tap on a WhatsApp / contact link to the business. */
export const trackContact = (source: string) =>
  send('Contact', 'contact', { content_name: source });

/** Tap on a button that jumps to the packages. GA4 only: Meta has no standard event for it. */
export const trackPackagesTap = (source: string) => {
  try {
    window.gtag?.('event', 'packages_tap', { content_name: source, price_arm: getPriceArm() });
  } catch {
    /* gtag blocked or not loaded */
  }
};

/** Tap on a picture that opens the sample gallery. GA4 only, like the packages tap. */
export const trackSampleGalleryTap = (source: string) => {
  try {
    window.gtag?.('event', 'sample_gallery_tap', { content_name: source, price_arm: getPriceArm() });
  } catch {
    /* gtag blocked or not loaded */
  }
};

/** Payment session about to open. */
export const trackCheckout = (value: number, packageName?: string) =>
  send('InitiateCheckout', 'begin_checkout', {
    value,
    currency: CURRENCY,
    content_name: packageName,
  });

/**
 * Payment confirmed by the server. Fires once per payment even if the
 * callback page is reloaded, and passes the payment id as Meta's eventID and
 * GA4's transaction_id so a later server-side send can be de-duplicated.
 */
export const trackPurchase = (paymentId: string, value: number, currency = CURRENCY, packageName?: string) => {
  const key = `mn-purchase-tracked:${paymentId}`;
  try {
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, '1');
  } catch {
    /* storage unavailable: still send once for this page load */
  }
  send(
    'Purchase',
    'purchase',
    { value, currency, content_name: packageName, transaction_id: paymentId },
    { eventId: paymentId },
  );
};
