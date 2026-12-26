import type { ReactNode } from 'react';
import '@/common/components/controls.css';

interface Props {
  on: boolean;
  onChange(on: boolean): void;
  children: ReactNode;
}

/** For something that is on or off, with its name beside it. */
export function Switch({ on, onChange, children }: Props) {
  return (
    <label className="switch-name">
      <input type="checkbox" role="switch" className="switch" checked={on} aria-checked={on} onChange={(event) => onChange(event.target.checked)} />
      {children}
    </label>
  );
}
