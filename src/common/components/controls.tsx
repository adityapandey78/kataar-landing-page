'use client';
import dynamic from 'next/dynamic';

// They stand on React Aria. The library weighs half as much as a page, and nobody needs it before the first press, so it comes after the page.
// The server still draws them.

/** A line for the label, and the field. */
const Place = () => <span aria-hidden className="block h-[calc(1lh+3.375rem)]" />;

export const Select = dynamic(() => import('@/common/components/aria/select').then((file) => file.Select), { loading: Place });
/** A select whose list is made by whoever uses it. */
export const Choice = dynamic(() => import('@/common/components/aria/select').then((file) => file.Choice), { loading: Place });
