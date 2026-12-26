/** The stroke is 2.5 of 20, edges lie on whole modules, ends are flat and corners sharp. Hidden from screen readers, so the words beside them must say it all. */
const drawIcon =
  (strokes: string, solid: string) =>
  ({ className = 'size-5' }: { className?: string }) => (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className={`shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d={solid} fill="currentColor" stroke="none" fillRule="evenodd" />
      <path d={strokes} />
    </svg>
  );

const SPEAKER = 'M0 7.5h3.75L10 2.5v15l-6.25-5H0z';

export const SoundOn = drawIcon('M13.75 7.5v5M18.75 5v10', SPEAKER);
export const SoundOff = drawIcon('m13 7.25 5.5 5.5m0-5.5L13 12.75', SPEAKER);
