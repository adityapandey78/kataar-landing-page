/** Written into the pages when they are built. Without one, the pages say that there is no address yet. */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || undefined;

export const CODE_URL = 'https://github.com/adityapandey78/kataar';
export const ISSUES_URL = `${CODE_URL}/issues`;

/** `encodeURIComponent`, because mail programs show the "+" of `URLSearchParams` as it is. */
export const emailLink = (address: string, subject: string, body?: string): string => {
  const link = `mailto:${address}?subject=${encodeURIComponent(subject)}`;
  return body ? `${link}&body=${encodeURIComponent(body)}` : link;
};

export const showEmailLink = (address: string): string =>
  emailLink(address, 'My show', 'Name of the show: \nCity: \nDate: \nNumber of seats: ');
