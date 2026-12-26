/** Where the Kataar app runs as a demo. Written into the pages when they are built. */
const APP_URL = process.env.NEXT_PUBLIC_APP_URL;

export const HAS_DEMO = Boolean(APP_URL);
/** The demo leads into a store that somebody made up. */
export const STORE = HAS_DEMO ? 'Try a store' : 'Open your store';

/** Into the demo, signed in as somebody made up, and there to `next`. While it runs nowhere, a page of ours says so. */
export function demoLink(as: 'buyer' | 'organizer', next?: string, app = APP_URL): string {
  if (!app) {
    return '/soon';
  }
  const link = new URL(`/demo/${as}`, app);
  if (next) {
    link.searchParams.set('next', next);
  }
  return link.href;
}
