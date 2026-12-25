import type { CSSProperties, ReactNode } from 'react';
import { Poster } from '@/common/components/poster';
import { paletteFor } from '@/common/helpers/poster-seed';

interface TicketEvent {
  id: string;
  name: string;
  /** The day and the time, each on its own line. */
  when: readonly string[];
  venue: string;
}

/** The product's one hero object. The stub below the perforation is the caller's. */
export function TicketObject({ event, children }: { event: TicketEvent; children: ReactNode }) {
  const ink = paletteFor(event.id);
  return (
    <div className="ticket" style={{ '--stock': ink.paper, '--print': ink.dark } as CSSProperties}>
      <div className="ticket-top sheen">
        <Poster strip seed={event.id} className="h-29 !rounded-none !shadow-none" />
        <div className="px-5 pt-5 pb-5">
          <p className="display text-[2.125rem]">{event.name}</p>
          <dl className="mt-4 grid grid-cols-[fit-content(62%)_1fr] gap-x-6">
            <Fact term="Date">
              {event.when.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </Fact>
            <Fact term="Venue">{event.venue}</Fact>
          </dl>
        </div>
      </div>
      <div className="ticket-stub px-5 pt-5 pb-7">{children}</div>
    </div>
  );
}

const Fact = ({ term, children }: { term: string; children: ReactNode }) => (
  <div className="min-w-0">
    <dt className="label opacity-85">{term}</dt>
    <dd className="mt-0.5 text-[0.9375rem] leading-tight font-semibold">{children}</dd>
  </div>
);

/** The row and seat, large enough for an usher to read at arm's length. */
export const SeatNumbers = ({ row, number }: { row: ReactNode; number: ReactNode }) => (
  <dl className="flex shrink-0 gap-5 text-right">
    <Big term="Row" value={row} />
    <Big term="Seat" value={number} />
  </dl>
);

const Big = ({ term, value }: { term: string; value: ReactNode }) => (
  <div>
    <dt className="label opacity-85">{term}</dt>
    <dd className="display text-[3.5rem] !leading-[0.85]">{value}</dd>
  </div>
);

/** Modules of white around a QR code; the standard asks for four. */
const QUIET = 4;

export function EntryCode({ qr: { path, size }, label, className }: { qr: { path: string; size: number }; label: string; className: string }) {
  return (
    <svg role="img" aria-label={label} viewBox={`${-QUIET} ${-QUIET} ${size + QUIET * 2} ${size + QUIET * 2}`} shapeRendering="crispEdges" className={className}>
      <path d={path} fill="#000" />
    </svg>
  );
}
