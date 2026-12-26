import type { Answer } from '@/common/types/helpers';

// What an organizer asks first. The answers stand on the help page and on the organizers' page.

export const COST_ANSWER: Answer = {
  question: 'What does selling cost?',
  answer:
    '2% of each ticket, plus GST. On a ₹1,000 ticket that is ₹23.60. The buyer pays the 3% booking fee on top. Opening a store is free, and free tickets cost nothing.',
};
export const PAYOUT_ANSWER: Answer = {
  question: 'When do I get my money?',
  answer:
    "Payouts to your bank are built, but not switched on. We won't guess a date. This answer changes the day they work.",
};
export const SCANNING_ANSWER: Answer = {
  question: 'Can I scan tickets at the door?',
  answer:
    "Not yet. Download the list of buyers and tick off the names. That works for 80 people. It won't for 6,000.",
};
