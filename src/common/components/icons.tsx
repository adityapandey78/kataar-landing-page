/**
 * Kataar's own icons, cut from the stroke of the house line. The stroke is 2.5 of 20 and is the module of every drawing: edges
 * lie on whole modules, ends are flat, corners are sharp, and what matters most is solid.
 * At 24px a stroke is 3px wide with 3px of air, as in the line itself. Use 16 in small text, 20 beside text and in buttons, 24 alone.
 *
 * They take the colour of the text and are hidden from screen readers, so the words beside them, or the button's label, must say it all.
 */
const draw = (strokes: string, solid?: string) =>
  function Icon({ className = 'size-5' }: { className?: string }) {
    return (
      <svg aria-hidden viewBox="0 0 20 20" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.5">
        {solid && <path d={solid} fill="currentColor" stroke="none" fillRule="evenodd" />}
        <path d={strokes} />
      </svg>
    );
  };

export const SoundOn = draw('M13.75 7.5v5M18.75 5v10', 'M0 7.5h3.75L10 2.5v15l-6.25-5H0z');
export const SoundOff = draw('m13 7.25 5.5 5.5m0-5.5L13 12.75', 'M0 7.5h3.75L10 2.5v15l-6.25-5H0z');
