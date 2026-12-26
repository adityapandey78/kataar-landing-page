import type { Metadata } from 'next';
import { ButtonLink } from '@/common/components/button';
import { MessagePage } from '@/common/components/message-page';
import { GROUND } from '@/common/constants/ground';
import { BUTTON_TONE } from '@/common/constants/looks';
import { ROUTE } from '@/common/constants/routes';

export const metadata: Metadata = { title: 'Not found' };

const NotFound = () => (
  <MessagePage
    ground={GROUND.BLACK}
    title="We could not find this page"
    text="The link may be old, or have a letter missing."
  >
    <ButtonLink href={ROUTE.BUYERS} tone={BUTTON_TONE.PRIMARY}>
      Go to Kataar
    </ButtonLink>
  </MessagePage>
);
export default NotFound;
