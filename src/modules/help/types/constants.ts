import type { Ground } from '@/common/constants/ground';
import type { HelpTopic } from '@/common/constants/routes';
import type { Answer } from '@/common/types/helpers';

export interface HelpTopicAnswers {
  id: HelpTopic;
  title: string;
  answers: readonly Answer[];
}

export interface TopicStyle {
  board: Ground;
  ground: Ground;
}
