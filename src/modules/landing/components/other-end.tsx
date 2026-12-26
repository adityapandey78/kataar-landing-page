import { ButtonLink } from '@/common/components/button';
import { Person } from '@/modules/landing/components/person';
import { lookOf } from '@/modules/landing/helpers/crowd';

const FIVE = [0, 1, 2, 3, 4];

/** The way to the other page, for somebody who puts on shows. */
export const OtherEnd = () => (
  <section aria-labelledby="other-title" className="on-deep relative overflow-clip">
    <div className="wide grid items-end gap-x-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div className="py-16 lg:py-24">
        <h2 id="other-title" className="headline">
          Putting on a show?
        </h2>
        <p className="say mt-5 max-w-[28rem]">Sell tickets from your own page, and keep every buyer's email. You stand in the same queue as the big ones.</p>
        <ButtonLink href="/organizers" className="land-paper mt-7">
          Sell tickets
        </ButtonLink>
      </div>
      <div aria-hidden className="waiting">
        {FIVE.map((person) => (
          <span key={person}>
            <Person look={lookOf(person + 2, 'deep')} />
          </span>
        ))}
      </div>
    </div>
  </section>
);

