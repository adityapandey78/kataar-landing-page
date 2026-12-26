import { GROUND } from '@/common/constants/ground';
import { TITLE_SHADOW } from '@/common/helpers/letter-shadow';
import { Crowd } from '@/modules/everything/components/crowd';
import { HALVES_BOARDS } from '@/modules/everything/constants/boards';
import { CROWD_SHAPE, ROPE_SIDE } from '@/modules/everything/constants/crowd';
import '@/modules/everything/components/two-halves.css';

export const TwoHalves = () => (
  <section data-rope-side={ROPE_SIDE.RIGHT} className={`${GROUND.VIOLET} crowd-section two-halves`}>
    <div className="page-width">
      <h1 className="giant-title" style={{ textShadow: TITLE_SHADOW }}>
        What you get, <span className="block">in one queue.</span>
      </h1>
      <p className="lead">
        What you get when you're going, what you get when you're selling, and at the end, what you
        don't get yet.
      </p>
    </div>
    <Crowd
      ground={GROUND.VIOLET}
      ropeSide={ROPE_SIDE.RIGHT}
      shape={CROWD_SHAPE.TWO_BOARDS}
      firstGuest={2}
      boards={HALVES_BOARDS}
    />
  </section>
);
