'use client';

import dynamic from 'next/dynamic';

// The library behind them weighs half as much as a page, so it comes after the page. The server still draws the controls.

const FieldPlace = () => <span aria-hidden className="block h-[calc(1lh+3.375rem)]" />;

export const Select = dynamic(
  () => import('@/common/components/aria/select').then((file) => file.Select),
  { loading: FieldPlace },
);
export const SearchableSelect = dynamic(
  () => import('@/common/components/aria/select').then((file) => file.SearchableSelect),
  { loading: FieldPlace },
);
