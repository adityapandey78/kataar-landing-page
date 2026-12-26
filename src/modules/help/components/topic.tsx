import { PersonHolding } from '@/common/components/person-holding';
import { guestLook } from '@/common/helpers/guest-look';
import { TOPIC_STYLES } from '@/modules/help/constants/topic-styles';
import type { HelpTopicAnswers } from '@/modules/help/types/constants';

export const Topic = ({ id, title, answers, index }: HelpTopicAnswers & { index: number }) => {
  const { board, ground } = TOPIC_STYLES[id];
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className={`${ground} topic`}>
      <PersonHolding look={guestLook(index, ground)} className="topic-holder">
        <h2 id={titleId} className={`${board} display topic-board`}>
          {title}
        </h2>
      </PersonHolding>
      <dl>
        {answers.map(({ question, answer }) => (
          <div key={question}>
            <dt className="display">{question}</dt>
            <dd>{answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
