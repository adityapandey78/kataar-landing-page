import { type Answer, COSTS, PAYOUTS, SCANNING } from '@/modules/help/constants';

const ANSWERS: readonly Answer[] = [
  COSTS,
  PAYOUTS,
  SCANNING,
  {
    question: 'How do people find my show?',
    answer: 'Your own link sells first. To stand in the queue on Explore, where people look for shows, a person at Kataar checks your name, your phone number, and a venue or an earlier event.',
  },
];

/** What an organizer asks before anything else, pasted on a wall. */
export const Costs = () => (
  <section aria-labelledby="costs-title" className="night costs">
    <h2 id="costs-title" className="wide headline">
      What it costs. What it can't do yet.
    </h2>
    <dl className="wide notices">
      {ANSWERS.map(({ question, answer }) => (
        <div key={question}>
          <dt className="display">{question}</dt>
          <dd>{answer}</dd>
        </div>
      ))}
    </dl>
  </section>
);
