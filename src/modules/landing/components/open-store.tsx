import Link from 'next/link';
import { demoLink, STORE } from '@/common/helpers/app-link';

export const OpenStore = ({ className, tone }: { className?: string; tone?: 'rani' }) => (
  <Link href={demoLink('organizer')} className={className} data-tone={tone}>
    {STORE}
  </Link>
);
