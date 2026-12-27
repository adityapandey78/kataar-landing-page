import { PersonHolding } from '@/common/components/person-holding';
import { Poster } from '@/common/components/poster';
import { INK } from '@/common/constants/ink';
import type { Palette, PersonLook } from '@/common/types/helpers';
import '@/modules/buyers/components/poster-bringer.css';

/** Made up, and drawn from its id as the others are, but in the inks of this screen. */
const SHOW = { id: 'gig-139', name: 'The Secret Gig' };
const SHOW_INKS: Palette = {
  ground: INK.BLACK,
  a: INK.PINK,
  b: INK.LILAC,
  paper: INK.PAPER,
  dark: INK.BLACK,
};
const LOOK: PersonLook = { head: INK.PAPER, body: INK.BLACK };

/** Somebody looks over the lower edge of the screen, and then holds up a show that nobody has heard of. */
export const PosterBringer = () => (
  <div aria-hidden className="poster-bringer">
    <div className="poster-bringer-rising">
      <PersonHolding look={LOOK}>
        <Poster seed={SHOW.id} name={SHOW.name} palette={SHOW_INKS} />
      </PersonHolding>
      <b className="tag">Found one!</b>
    </div>
  </div>
);
