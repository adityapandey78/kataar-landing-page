import Link from 'next/link';
import { GROUND } from '@/common/constants/ground';
import { ROUTE } from '@/common/constants/routes';
import { Crowd } from '@/modules/everything/components/crowd';
import { MISSING_BOARDS } from '@/modules/everything/constants/boards';
import { ROPE_SIDE } from '@/modules/everything/constants/crowd';
import '@/modules/everything/components/still-missing.css';

export const StillMissing = () => (
  <section
    aria-labelledby="missing-title"
    data-rope-side={ROPE_SIDE.RIGHT}
    className={`${GROUND.YELLOW} crowd-section`}
  >
    <h2 id="missing-title" className="page-width headline crowd-section-title">
      Four things are missing. You should hear it from us.
    </h2>
    <p className="page-width lead still-missing-help">
      Still wondering about something? The short answers are in <Link href={ROUTE.HELP}>Help</Link>.
    </p>
    <Crowd
      ground={GROUND.YELLOW}
      ropeSide={ROPE_SIDE.RIGHT}
      firstGuest={47}
      boards={MISSING_BOARDS}
    />
  </section>
);
