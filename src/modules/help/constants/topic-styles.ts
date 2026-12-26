import { GROUND } from '@/common/constants/ground';
import { HELP_TOPIC, type HelpTopic } from '@/common/constants/routes';
import type { TopicStyle } from '@/modules/help/types/constants';

export const TOPIC_STYLES: Readonly<Record<HelpTopic, TopicStyle>> = {
  [HELP_TOPIC.FINDING]: { board: GROUND.BLACK, ground: GROUND.VIOLET },
  [HELP_TOPIC.BUYING]: { board: GROUND.YELLOW, ground: GROUND.PAPER },
  [HELP_TOPIC.CHANGES]: { board: GROUND.BLACK, ground: GROUND.BLUE },
  [HELP_TOPIC.SELLING]: { board: GROUND.PINK, ground: GROUND.BLACK },
  [HELP_TOPIC.ABOUT]: { board: GROUND.BLACK, ground: GROUND.YELLOW },
};
