import { ButtonLink } from '@/common/components/button';
import { CONTACT_EMAIL, letterTo, NOTES } from '@/common/helpers/contact';
import { HELP } from '@/modules/help/constants';
import { Holder } from '@/modules/landing/components/holder';
import { Mark } from '@/modules/landing/components/logo';
import { LOOKS, type Look } from '@/modules/landing/helpers/crowd';
import '@/modules/help/help.css';

const [AMBER, PAPER] = [LOOKS.amber, LOOKS.paper];
const WRITES: Look = { head: AMBER, body: LOOKS.blue };
/** Who holds each group, what colour their board has, and what they stand on. */
const HOLDS: Readonly<Record<string, { look: Look; board: string; ground: string }>> = {
  finding: { look: { head: PAPER, body: LOOKS.blue }, board: 'night', ground: 'noon' },
  buying: { look: { head: AMBER, body: LOOKS.teal }, board: 'on-rani', ground: 'on-paper' },
  changes: { look: { head: PAPER, body: LOOKS.red }, board: 'noon', ground: 'dusk' },
  selling: { look: { head: AMBER, body: LOOKS.blue }, board: 'on-rani', ground: 'night' },
  about: { look: { head: PAPER, body: LOOKS.teal }, board: 'on-paper', ground: 'on-deep' },
};

/** Somebody has a question. So nothing here moves, and every answer is open. */
export const HelpPage = () => (
  <main className="landing">
    <div className="on-rani contact">
      <div className="contact-words">
        <h1 className="display">Help</h1>
        <p className="say">Short answers. Some of them are still no.</p>
        <p className="contact-small">Kataar isn't open yet. This is how it works from the day it opens.</p>
      </div>
      <section id="contact" aria-labelledby="contact-title">
        <Holder look={WRITES} className="writes">
          <div className="on-paper envelope">
            <span aria-hidden className="postage">
              <Mark />
            </span>
            <h2 id="contact-title" className="display">
              Write to a person
            </h2>
            {CONTACT_EMAIL ? <Letters email={CONTACT_EMAIL} /> : <NoAddress />}
          </div>
        </Holder>
      </section>
      <nav aria-label="Questions" className="askers">
        <ul>
          {HELP.map(({ id, title }, i) => (
            <li key={id}>
              <Holder look={HOLDS[id]!.look}>
                <a href={`#${id}`} className={`${i % 2 ? 'night' : 'noon'} display board-name`}>
                  {title}
                </a>
              </Holder>
            </li>
          ))}
        </ul>
      </nav>
    </div>
    {HELP.map(({ id, title, answers }) => (
      <section key={id} id={id} aria-labelledby={`${id}-title`} className={`${HOLDS[id]!.ground} asks`}>
        <Holder look={HOLDS[id]!.look} className="asker">
          <h2 id={`${id}-title`} className={`${HOLDS[id]!.board} display board-name`}>
            {title}
          </h2>
        </Holder>
        <dl>
          {answers.map(({ question, answer }) => (
            <div key={question}>
              <dt className="display">{question}</dt>
              <dd>{answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    ))}
  </main>
);

const Letters = ({ email }: { email: string }) => (
  <>
    <a href={`mailto:${email}`} className="display address" style={{ '--long': email.length } as React.CSSProperties}>
      {email}
    </a>
    <p className="envelope-says">A person reads it, and a person answers.</p>
    <p className="envelope-press">
      <ButtonLink href={letterTo(email, 'A question')} className="land-dark">
        Ask a question
      </ButtonLink>
      <ButtonLink href={letterTo(email, 'My show', 'Name of the show: \nCity: \nDate: \nNumber of seats: ')} tone="rani">
        I have a show
      </ButtonLink>
    </p>
  </>
);

const NoAddress = () => (
  <>
    <p className="envelope-says envelope-none">Our email address will stand here before the first ticket is sold. Today there is nothing to buy, so nothing can go wrong yet.</p>
    <p className="envelope-says">
      <a href={NOTES} className="underline underline-offset-4">
        Know GitHub? Leave us a note there.
      </a>
    </p>
  </>
);
