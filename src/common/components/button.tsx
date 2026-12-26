import Link from 'next/link';
import type { ComponentProps } from 'react';
import { BUTTON_TONE } from '@/common/constants/looks';
import type { ButtonLook } from '@/common/types/components';

export const Button = ({
  tone = BUTTON_TONE.PLAIN,
  className = '',
  ...rest
}: ComponentProps<'button'> & ButtonLook) => (
  <button type="button" {...rest} data-tone={tone} className={`btn ${className}`} />
);

export const ButtonLink = ({
  tone = BUTTON_TONE.PLAIN,
  className = '',
  ...rest
}: ComponentProps<typeof Link> & ButtonLook) => (
  <Link {...rest} data-tone={tone} className={`btn ${className}`} />
);
