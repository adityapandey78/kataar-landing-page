'use client';

import { formatCount } from '@/common/helpers/format';
import { Finder } from '@/modules/landing/components/finder';
import { Person } from '@/modules/landing/components/person';
import { hop, QueueLine } from '@/modules/landing/components/queue-line';
import { Clock, Counter, Street } from '@/modules/landing/components/street';
import { BuyersTop } from '@/modules/landing/components/top';
import { useYou } from '@/modules/landing/components/you';
import { FIRST_PLACE } from '@/modules/landing/constants';

const HOPS_IN_HOUR = 60;

/** The visitor stands at the back of a queue that folds all through the street. */
export function Noon() {
  const { ahead, moved } = useYou();
  return (
    <section data-first className="noon flex min-h-svh flex-col">
      <BuyersTop />
      <div className="wide relative z-10 pt-4 lg:pt-6">
        <h1 className="display text-[clamp(3.25rem,14.6vw,4.5rem)] lg:text-[min(7.5vw,17svh)]">
          Hours in the queue. <span className="slam block text-[#5c1537]">Place gone.</span>
        </h1>
        <p className="say mt-4 max-w-none lg:mt-6">Kataar is a ticket site. Find events in your city, pick your exact seat, and we do the queueing.</p>
        <Finder />
      </div>
      <p className="sr-only">A folded queue leads to a ticket counter. You stand last, in pink.</p>
      <Street className="noon-street mt-auto">
        <Clock hours={Math.max(0, FIRST_PLACE - ahead) / HOPS_IN_HOUR} className="noon-clock" />
        <Counter className="noon-counter" />
        <QueueLine people={30} moved={moved} wall="blue" className="lane-back" />
        <div className="rope" />
        <QueueLine people={22} moved={moved} from={40} className="lane-middle" />
        <div className="rope rope-near" />
        <QueueLine still people={12} moved={moved} from={81} className="lane-front" />
        <span data-you className="noon-you">
          <b key={ahead} className="tag figures">
            You, {formatCount(ahead)} ahead
          </b>
          <Person className={hop(moved)} />
        </span>
      </Street>
    </section>
  );
}
