import { ButtonLink } from '@/common/components/button';
import { Person } from '@/common/components/person';
import { GROUND } from '@/common/constants/ground';
import { ROUTE } from '@/common/constants/routes';
import { guestLook } from '@/common/helpers/guest-look';
import { range } from '@/common/helpers/range';
import '@/modules/buyers/components/sell-invite.css';

const PEOPLE = range(5);

export const SellInvite = () => (
  <section aria-labelledby="sell-title" className={`${GROUND.VIOLET} relative overflow-clip`}>
    <div className="page-width grid items-end gap-x-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div className="py-16 lg:py-24">
        <h2 id="sell-title" className="headline">
          Putting on a show?
        </h2>
        <p className="lead mt-5 max-w-[28rem]">
          Sell tickets from your own page, and keep every buyer's email. You stand in the same queue
          as the big ones.
        </p>
        <ButtonLink href={ROUTE.ORGANIZERS} className="btn-paper mt-7">
          Sell tickets
        </ButtonLink>
      </div>
      <div aria-hidden className="sell-invite-queue">
        {PEOPLE.map((person) => (
          <span key={person}>
            <Person look={guestLook(person + 2, GROUND.VIOLET)} />
          </span>
        ))}
      </div>
    </div>
  </section>
);
