import Link from 'next/link';
import type { ComponentProps } from 'react';

interface Look {
  tone?: 'rani' | 'plain';
}

export const Button = ({ tone = 'plain', className = '', ...rest }: ComponentProps<'button'> & Look) => <button type="button" {...rest} data-tone={tone} className={`btn ${className}`} />;

export const ButtonLink = ({ tone = 'plain', className = '', ...rest }: ComponentProps<typeof Link> & Look) => <Link {...rest} data-tone={tone} className={`btn ${className}`} />;
