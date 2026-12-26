import { CURTAIN_BAND_PATH, CURTAIN_PATH, LETTERS_PATH } from '@/common/constants/logo';

const CurtainK = () => (
  <>
    <path fill="var(--curtain)" d={CURTAIN_PATH} />
    <path fill="var(--band)" d={CURTAIN_BAND_PATH} />
  </>
);

export const LogoMark = ({ className = '' }: { className?: string }) => (
  <svg aria-hidden viewBox="0 4 80 88" className={className}>
    <CurtainK />
  </svg>
);

export const Logo = () => (
  <svg aria-hidden viewBox="0 0 405 97">
    <CurtainK />
    <path fill="currentColor" d={LETTERS_PATH} />
  </svg>
);
