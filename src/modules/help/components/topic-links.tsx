import { PersonHolding } from '@/common/components/person-holding';
import { GROUND } from '@/common/constants/ground';
import { guestLook } from '@/common/helpers/guest-look';
import { HELP_TOPICS } from '@/modules/help/constants/help-topics';

export const TopicLinks = () => (
  <nav aria-label="Questions" className="topic-links">
    <ul>
      {HELP_TOPICS.map(({ id, title }, index) => (
        <li key={id}>
          <PersonHolding look={guestLook(index, GROUND.PINK)}>
            <a
              href={`#${id}`}
              className={`${index % 2 ? GROUND.BLACK : GROUND.YELLOW} display topic-board`}
            >
              {title}
            </a>
          </PersonHolding>
        </li>
      ))}
    </ul>
  </nav>
);
