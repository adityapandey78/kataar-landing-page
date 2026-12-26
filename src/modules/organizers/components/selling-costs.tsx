import { GROUND } from '@/common/constants/ground';
import { COST_ANSWER, PAYOUT_ANSWER, SCANNING_ANSWER } from '@/common/constants/selling-answers';
import type { Answer } from '@/common/types/helpers';
import '@/modules/organizers/components/selling-costs.css';

const ANSWERS: readonly (Answer & { inShort: string })[] = [
  { inShort: '2%', ...COST_ANSWER },
  { inShort: 'Not yet', ...PAYOUT_ANSWER },
  { inShort: 'By list', ...SCANNING_ANSWER },
  {
    inShort: 'Your link',
    question: 'How do people find my show?',
    answer:
      'Your own link sells first. To stand in the queue on Explore, where people look for shows, a person at Kataar checks your name, your phone number, and a venue or an earlier event.',
  },
];

export const SellingCosts = () => (
  <section aria-labelledby="costs-title" className={`${GROUND.BLACK} selling-costs`}>
    <h2 id="costs-title" className="page-width headline">
      What it costs. What it can't do yet.
    </h2>
    <dl className="page-width selling-costs-answers">
      {ANSWERS.map(({ inShort, question, answer }) => (
        <div key={question}>
          <dt>{question}</dt>
          <dd className="display selling-costs-short">{inShort}</dd>
          <dd>{answer}</dd>
        </div>
      ))}
    </dl>
  </section>
);
