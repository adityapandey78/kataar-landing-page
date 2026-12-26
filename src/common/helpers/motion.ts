import { MEDIA } from '@/common/constants/media';

export const prefersReducedMotion = (): boolean => !matchMedia(MEDIA.MOTION_ALLOWED).matches;
