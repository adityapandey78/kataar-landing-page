'use client';

import { ButtonLink } from '@/common/components/button';
import { ShowQueue } from '@/common/components/show-queue';
import { COMEDY_SHOW, STADIUM_CONCERT } from '@/common/constants/example-shows';
import { GROUND } from '@/common/constants/ground';
import { KEYBOARD_KEY } from '@/common/constants/keyboard';
import { BUTTON_TONE, VISITOR_LOOK } from '@/common/constants/looks';
import { DEMO_ROLE } from '@/common/constants/routes';
import { demoLink, OPEN_STORE_LABEL } from '@/common/helpers/demo-link';
import type { QueuedShow } from '@/common/types/components';
import { NameBanner } from '@/modules/organizers/components/name-banner';
import { MAX_NAME_LENGTH, nameFeedback } from '@/modules/organizers/helpers/name-feedback';
import { useShowName } from '@/modules/organizers/hooks/use-show-name';
import '@/modules/organizers/components/name-your-show.css';

export const NameYourShow = () => {
  const { typedName, name, posterSeed, setTypedName } = useShowName();
  const queue: QueuedShow[] = [
    {
      ...COMEDY_SHOW,
      id: posterSeed,
      name,
      place: 0,
      look: VISITOR_LOOK,
      className: 'show-visitors',
    },
    { ...STADIUM_CONCERT, place: 1 },
  ];
  return (
    <section className={`${GROUND.BLACK} name-your-show`}>
      <div className="page-width name-your-show-text">
        <h1 className="headline">Sell your tickets. Keep your crowd.</h1>
        <p className="lead">
          Kataar gives you your own page to sell tickets from, and the email of everyone who buys.
        </p>
        <NameBanner name={name} />
      </div>
      <div className="name-your-show-stage">
        <div className="page-width name-your-show-form">
          <label>
            <span className="font-bold">Name your show</span>
            <input
              className="show-name-input"
              maxLength={MAX_NAME_LENGTH}
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="done"
              value={typedName ?? ''}
              placeholder={name}
              onKeyDown={(event) => {
                if (event.key === KEYBOARD_KEY.ENTER) {
                  event.currentTarget.blur();
                }
              }}
              onChange={({ target }) => setTypedName(target.value)}
            />
          </label>
          <div className="name-your-show-controls">
            <ButtonLink href={demoLink(DEMO_ROLE.ORGANIZER)} tone={BUTTON_TONE.PRIMARY}>
              {OPEN_STORE_LABEL}
            </ButtonLink>
            <output className="font-semibold">{nameFeedback(typedName)}</output>
          </div>
          <p className="font-semibold">
            We take 2% of each ticket, plus GST. Free tickets cost nothing.
          </p>
        </div>
        <p className="sr-only">
          Your show's name in giant letters. Its poster stands in a queue in front of a stadium
          concert's poster of the same size.
        </p>
        <div className="queue">
          <div aria-hidden className="pavement" />
          <ShowQueue shows={queue} ground={GROUND.BLACK} />
        </div>
      </div>
    </section>
  );
};
