import { type CSSProperties, type ReactNode, useId, useLayoutEffect, useRef } from 'react';
import { FootPrint } from '@/modules/buyers/components/foot-print';
import { EVENT_KIND_NAMES, type EventKind } from '@/modules/buyers/constants/event-kinds';
import { LETTER_MOODS } from '@/modules/buyers/constants/letter-moods';
import { linesOf, stepsBetween, stretchFor } from '@/modules/buyers/helpers/big-letters';
import '@/modules/buyers/components/big-word.css';

const BASELINE = '86%';

/** What a field says before anything is chosen. */
export const HollowWord = ({ text }: { text: string }) => (
  <svg aria-hidden className="big-word big-word-outlined big-word-hollow">
    <text x="0.03em" y={BASELINE}>
      {text.toUpperCase()}
    </text>
  </svg>
);

export const KindWord = ({ kind }: { kind: EventKind }) => {
  const { stretch, gap, pushes, heights, tilts, transform, printShift, printRaise } =
    LETTER_MOODS[kind];
  const patternId = useId();
  return (
    <MeasuredWord
      className="big-word-outlined"
      style={{ fontStretch: `${stretch}%`, letterSpacing: gap && `${gap}em` }}
    >
      <FootPrint
        id={patternId}
        kind={kind}
        baseline={BASELINE}
        shift={printShift}
        raise={printRaise}
      />
      <text
        x="0.03em"
        y={BASELINE}
        dx={pushes && inEm(pushes)}
        dy={heights && inEm(stepsBetween(heights))}
        rotate={tilts?.join(' ')}
        style={{ fill: `url(#${patternId})`, transform }}
      >
        {EVENT_KIND_NAMES[kind].toUpperCase()}
      </text>
    </MeasuredWord>
  );
};

export const CityWord = ({ city }: { city: string }) => {
  const lines = linesOf(city);
  const longestLine = Math.max(...lines.map((line) => line.length));
  return (
    <MeasuredWord
      className={lines.length > 1 ? 'big-word-two-lines' : undefined}
      style={{ fontStretch: `${stretchFor(longestLine)}%` }}
    >
      {lines.map((line, index) => (
        <text key={line} y={BASELINE} dy={`${(index + 1 - lines.length) * 0.8}em`}>
          {line.toUpperCase()}
        </text>
      ))}
    </MeasuredWord>
  );
};

const inEm = (lengths: readonly number[]) =>
  lengths.map((length) => `${length.toFixed(3)}em`).join(' ');

/** As large as its field allows, which only the browser can know: it has the font. */
const MeasuredWord = ({
  className = '',
  style,
  children,
}: {
  className?: string;
  style: CSSProperties;
  children: ReactNode;
}) => {
  const wordRef = useRef<SVGSVGElement>(null);
  useLayoutEffect(() => {
    const word = wordRef.current!;
    const fontSize = Number.parseFloat(getComputedStyle(word).fontSize);
    const { left } = word.getBoundingClientRect();
    const width = Math.max(
      ...[...word.querySelectorAll('text')].map(
        (line) => line.getBoundingClientRect().right - left,
      ),
    );
    word.style.setProperty('--word-width', `${width / fontSize}`);
  });
  return (
    <svg ref={wordRef} aria-hidden className={`big-word ${className}`} style={style}>
      {children}
    </svg>
  );
};
