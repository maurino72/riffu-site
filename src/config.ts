/**
 * The one source of truth for the facts every page shares. Pages and components import from
 * here; nothing hard-codes the App Store URL, the domain or the company.
 */

/** Riffu's App Store Connect app id (`ascAppId` in the app repository's `eas.json`). */
export const APP_STORE_ID = '6838997064';

/** Every download button, badge and QR code points here. It resolves once the app is public. */
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;

/**
 * Is Pro on sale in the app that is in the store? While it is not (the free launch: the app
 * repository's `docs/FREE-PRO.md`, part 6), the landing and the support page say nothing about
 * Pro, a subscription or a price. Set it to true with the app version that sells Pro.
 */
export const PRO_ON_SALE: boolean = false;

/** The primary domain. `getriffu.app` redirects to it (set in Vercel, not here). */
export const SITE_URL = 'https://getriffu.com';

export const SUPPORT_EMAIL = 'support@getriffu.com';

export const COMPANY = {
  name: 'BOMAU LLC',
  address: '1209 Mountain Road Place NE, Albuquerque, NM 87110, United States',
} as const;

/** The date shown as "Last updated" on the legal pages. Change it with every change to them. */
export const LEGAL_UPDATED = '2026-12-22';

/** Open Graph images, one per language, 1200 × 630 (`public/og/`). */
export const OG_IMAGE = { en: '/og/en.png', es: '/og/es.png', width: 1200, height: 630 } as const;
