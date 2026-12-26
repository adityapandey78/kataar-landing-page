import type { SwitchProps } from '@/common/types/components';
import '@/common/components/controls.css';

export const Switch = ({ isOn, onChange, children }: SwitchProps) => (
  <label className="switch-name">
    <input
      type="checkbox"
      role="switch"
      className="switch"
      checked={isOn}
      aria-checked={isOn}
      onChange={(event) => onChange(event.target.checked)}
    />
    {children}
  </label>
);
