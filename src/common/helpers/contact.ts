/** Where people write to. Written into the pages when they are built, and until somebody gives one, the pages say so. */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || undefined;

export const CODE = 'https://github.com/adityapandey78/kataar';
export const NOTES = `${CODE}/issues`;

/** A letter that is begun already. */
export const letterTo = (email: string, subject: string, body = '') => `mailto:${email}?${[`subject=${encodeURIComponent(subject)}`, body && `body=${encodeURIComponent(body)}`].filter(Boolean).join('&')}`;
