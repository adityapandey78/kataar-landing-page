import type { Metadata } from 'next';
import { ButtonLink } from '@/common/components/button';
import { MessagePage } from '@/common/components/message-page';
import { Person } from '@/common/components/person';
import { GROUND } from '@/common/constants/ground';
import { BUTTON_TONE } from '@/common/constants/looks';
import { ROUTE } from '@/common/constants/routes';

export const metadata: Metadata = { title: 'Not open yet', robots: { index: false } };

const Page = () => (
  <MessagePage
    ground={GROUND.YELLOW}
    title="You're early."
    text="Kataar is built, but not open yet. Every button will work from the day it opens. Until then there's nothing to buy and nothing to sign up for, but plenty to look at."
    picture={<Person />}
  >
    <div className="flex flex-wrap gap-3.5">
      <ButtonLink href={ROUTE.EVERYTHING} tone={BUTTON_TONE.PRIMARY}>
        See what you get
      </ButtonLink>
      <ButtonLink href={ROUTE.HELP} className="btn-paper">
        Read the answers
      </ButtonLink>
    </div>
  </MessagePage>
);
export default Page;
