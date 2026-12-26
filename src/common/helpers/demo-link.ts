import { type DemoRole, ROUTE } from '@/common/constants/routes';

/** Written into the pages when they are built. */
const APP_URL = process.env.NEXT_PUBLIC_APP_URL;

export const HAS_DEMO = Boolean(APP_URL);
/** The store of the demo belongs to somebody made up. */
export const OPEN_STORE_LABEL = HAS_DEMO ? 'Try a store' : 'Open your store';

/** Opens `path` in the demo. While the demo runs nowhere, a page of ours says so. */
export const demoLink = (role: DemoRole, path?: string, appUrl = APP_URL): string => {
  if (!appUrl) {
    return ROUTE.SOON;
  }
  const link = new URL(`/demo/${role}`, appUrl);
  if (path) {
    link.searchParams.set('next', path);
  }
  return link.href;
};
