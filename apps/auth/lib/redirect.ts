/**
 * Browser navigations that must bypass the Next.js router.
 *
 * `next/router` only handles same-origin routes. Session expiry fires from
 * module scope (outside React), and the store hand-off is cross-origin, so
 * both flows need a full document navigation.
 */

/** Navigate to an absolute or cross-origin URL (keeps history). */
export const redirect = (url: string): void => {
  window.location.href = url;
};

/**
 * Expired-session fallback. There is no router instance at module scope, so
 * this must use a browser navigation instead of `router.replace`.
 */
export const redirectToLogin = (): void => {
  // The destination is relative, but this runs outside any router context.
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.href = "/login";
};
