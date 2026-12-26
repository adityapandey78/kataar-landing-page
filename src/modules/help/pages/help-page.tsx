import { GROUND } from '@/common/constants/ground';
import { ContactLetter } from '@/modules/help/components/contact-letter';
import { Topic } from '@/modules/help/components/topic';
import { TopicLinks } from '@/modules/help/components/topic-links';
import { HELP_TOPICS } from '@/modules/help/constants/help-topics';
import '@/modules/help/help.css';

/** Whoever comes here has a question, so nothing moves, and every answer is open. */
export const HelpPage = () => (
  <main className="page">
    <div className={`${GROUND.PINK} contact`}>
      <div className="contact-text">
        <h1 className="display">Help</h1>
        <p className="lead">Short answers. Some of them are still no.</p>
        <p className="contact-note">
          Kataar isn't open yet. This is how it works from the day it opens.
        </p>
      </div>
      <ContactLetter />
      <TopicLinks />
    </div>
    {HELP_TOPICS.map((topic, index) => (
      <Topic key={topic.id} {...topic} index={index} />
    ))}
  </main>
);
