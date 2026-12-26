import { HELP_TOPIC } from '@/common/constants/routes';
import { COST_ANSWER, PAYOUT_ANSWER, SCANNING_ANSWER } from '@/common/constants/selling-answers';
import type { HelpTopicAnswers } from '@/modules/help/types/constants';

/** What the app does today. When it changes, the answer changes with it. */
export const HELP_TOPICS: readonly HelpTopicAnswers[] = [
  {
    id: HELP_TOPIC.FINDING,
    title: 'Finding',
    answers: [
      {
        question: 'Is every event in my city here?',
        answer:
          "No. You find events that sell their tickets on Kataar, or give them away free here. If one is missing, its organizer isn't with us.",
      },
      {
        question: 'Which show stands first?',
        answer:
          "The soonest. Money doesn't count, size doesn't count, and what you looked at before doesn't count. Everybody sees the same order. Sold-out shows stay in their place, in grey, because tickets can come back.",
      },
      {
        question: 'Can somebody pay to stand higher?',
        answer:
          'No, not anywhere. "Picked by Kataar" is chosen by a person, and nobody pays for that either.',
      },
      {
        question: 'How do I search?',
        answer:
          'By city, date, price, language, indoors or outdoors, or for children. You can also type a performer, a venue or a kind of event. You can sort by lowest price or newly added.',
      },
      {
        question: 'Can I bring my child?',
        answer:
          "Look for the age limit on the event page. It's there before you pay. One filter shows only events for children.",
      },
      {
        question: 'Are there stairs? Is there a lift?',
        answer:
          'The event page has no place for that yet. It has the address, and says who sells the tickets. Please ask them before you buy.',
      },
      {
        question: 'Can I follow an artist, or get an alert for new shows?',
        answer:
          'No. The one alert we have is for sold-out shows: we email you when tickets come back.',
      },
      {
        question: 'Who checks the organizers?',
        answer:
          "A person at Kataar, before their events stand on Explore. We look at the name, a phone number that somebody answers, and a venue or an earlier event. It's a check, not a guarantee.",
      },
      {
        question: 'An event looks wrong. Who do I tell?',
        answer:
          'Press "Report this event" at the foot of its page. A person at Kataar reads it. For anything about the show itself, ask whoever sells it.',
      },
    ],
  },
  {
    id: HELP_TOPIC.BUYING,
    title: 'Buying',
    answers: [
      {
        question: 'What do I pay?',
        answer:
          'The ticket, a 3% booking fee, and 18% GST on that fee. A ₹1,000 ticket comes to ₹1,035.40, and you see that price from the start. Free tickets have no fee.',
      },
      { question: 'How can I pay?', answer: 'By UPI or card.' },
      {
        question: 'Do I need an account?',
        answer:
          'Not to look, and not to pick a seat. To buy, you sign in with a code that we email you. No password.',
      },
      {
        question: 'How long is my seat held?',
        answer: '8 minutes, while you pay. After that, somebody else can have it.',
      },
      {
        question: 'What is a waiting room?',
        answer:
          'An online queue that some big sales have. Everybody who comes before sales open gets a random spot in it, so refreshing gains nothing. You can close the page and keep your spot.',
      },
      {
        question: "It's sold out. What now?",
        answer:
          'Press "Tell me if tickets come back" on the event page. We email you when there are some. We can\'t hold one for you, so be quick.',
      },
      {
        question: 'Does a screenshot of my ticket work?',
        answer:
          "Don't count on it. The code on your ticket changes every 30 seconds, so a picture is soon too old. Bring the phone with the ticket on it.",
      },
      {
        question: 'Can I give my ticket to a friend, or sell it?',
        answer: 'Not on Kataar yet. Both are still missing.',
      },
    ],
  },
  {
    id: HELP_TOPIC.CHANGES,
    title: 'When plans change',
    answers: [
      {
        question: 'The show is cancelled. What do I get?',
        answer:
          "Everything you paid online, booking fee included. You don't have to ask. It goes back to where you paid from. If you paid at the door, the organizer gives you that back.",
      },
      {
        question: 'How many days does a refund take?',
        answer:
          "We can't say yet. No real payment has gone through Kataar so far, and we won't guess. The number will stand here.",
      },
      {
        question: 'The show moves to another day. What now?',
        answer:
          "You get an email with the old date and the new one. If the new one doesn't suit you, give your whole order back for the full price, booking fee included. You have 7 days, or until the show starts if that is sooner.",
      },
      {
        question: "I can't come. Do I get my money back?",
        answer:
          "That is up to the organizer. They don't have to, but if they do, you get the booking fee back too.",
      },
    ],
  },
  {
    id: HELP_TOPIC.SELLING,
    title: 'Selling',
    answers: [
      COST_ANSWER,
      PAYOUT_ANSWER,
      {
        question: 'Will Kataar fill my room?',
        answer:
          "We can't promise that. We are new and have no crowd yet, so your own link does the work at first. Your show also stands in the queue, by its date.",
      },
      {
        question: 'How do I get into the queue on Explore?',
        answer:
          'A person here says yes once. We look at your name, a phone number that somebody answers, and a venue or an earlier event. You can sell with your own link before that.',
      },
      {
        question: "Do I get my buyers' emails?",
        answer:
          'Yes, with every order. You can download the whole list, with names, whenever you want.',
      },
      SCANNING_ANSWER,
      {
        question: 'Can I sell tickets at the door?',
        answer: 'Yes. Take cash, UPI or card, print the ticket, and the till adds it up.',
      },
      {
        question: 'What if I have to cancel?',
        answer:
          'You press once. Everybody who paid online gets an email and all their money back. Money that you took at the door, you give back yourself.',
      },
    ],
  },
  {
    id: HELP_TOPIC.ABOUT,
    title: 'About',
    answers: [
      {
        question: 'Is Kataar open?',
        answer:
          "Not yet. It's built, but today nobody can buy or sell a ticket on it. We have no date, so we don't give one.",
      },
      {
        question: 'What does the name mean?',
        answer: 'Kataar is Hindi for queue. Here the shows stand in it, with the soonest in front.',
      },
      {
        question: 'Can I see the code?',
        answer: "Yes, it's public on GitHub. If that means nothing to you, you're missing nothing.",
      },
      {
        question: 'Why does this site click?',
        answer:
          'We like the sound. It may play even when your phone is on silent. The switch is at the bottom of every page.',
      },
    ],
  },
];
