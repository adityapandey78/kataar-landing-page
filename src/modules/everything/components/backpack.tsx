import { INK } from '@/common/constants/ink';

/** What goes in stands behind the bag, in the order of the labels: water, shoes, torch, something warm. */
export const Backpack = () => (
  <svg viewBox="-10 -14 290 310" className="trek-bag">
    <path d="M70 70V44a34 34 0 0 1 68 0v26" fill="none" stroke={INK.BLACK} strokeWidth="12" />
    <g className="packed-thing">
      <g transform="rotate(-9 50 60)">
        <rect x="34" width="26" height="16" rx="4" fill={INK.RED} />
        <rect x="24" y="14" width="46" height="90" rx="12" fill={INK.BLUE} />
        <rect x="24" y="36" width="46" height="16" fill={INK.PAPER} />
      </g>
    </g>
    <g className="packed-thing">
      <path d="M196 214q34 0 34 22" fill="none" stroke={INK.BLACK} strokeWidth="6" />
      <path fill={INK.RED} d="M206 232h34v26l34 12v16h-68z" />
      <path fill={INK.BLACK} d="M204 284h72v9h-72z" />
    </g>
    <g className="packed-thing">
      <g transform="rotate(10 170 60)">
        <path fill={INK.AMBER} d="M142 6h56l-12 30h-32z" />
        <rect x="154" y="36" width="32" height="60" rx="6" fill={INK.BLACK} />
      </g>
    </g>
    <g className="packed-thing">
      <rect x="78" y="34" width="60" height="60" rx="18" fill={INK.TEAL} />
      <path fill={INK.PAPER} d="M78 46h60v7H78z" />
    </g>
    <rect y="62" width="220" height="210" rx="46" fill={INK.YELLOW} />
    <path
      fill={INK.BLACK}
      opacity=".18"
      d="M170 62h4a46 46 0 0 1 46 46v118a46 46 0 0 1-46 46h-4z"
    />
  </svg>
);
