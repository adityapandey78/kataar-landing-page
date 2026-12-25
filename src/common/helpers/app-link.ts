/** Written into the pages when they are built. */
const APP_URL = process.env.NEXT_PUBLIC_APP_URL;

/** A page of the Kataar app, which runs somewhere else. While it runs nowhere, a page of ours says so. */
export const appLink = (path: string, app = APP_URL): string => (app ? new URL(path, app).href : '/soon');
