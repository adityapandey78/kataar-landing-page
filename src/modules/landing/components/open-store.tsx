import Link from 'next/link';
import { appLink } from '@/common/helpers/app-link';

export const OpenStore = ({ className, tone }: { className?: string; tone?: 'rani' }) => (
  <Link href={appLink('/signup')} className={className} data-tone={tone}>
    Open your store
  </Link>
);
