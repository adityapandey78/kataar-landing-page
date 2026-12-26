const OFFERS = [
  'Pay ₹50,000 to go first',
  'Pay ₹5 lakh to go first',
  'Pay ₹1 crore to go first',
  'Take it back',
];

export const LAST_OFFER = OFFERS.length - 1;

export const payOffer = (
  offersMade: number,
  visitorShow?: string,
): { nextOffer: string; answer: string } => {
  const answers = [
    '',
    visitorShow ? `No, thank you. ${visitorShow} stays in front.` : 'No, thank you. Nobody moved.',
    visitorShow
      ? 'Still no. They play on 27 March, so they wait.'
      : 'Still no. It plays on 27 March, so it waits.',
    'Uncle tried a box of sweets. Also no.',
  ];
  return { nextOffer: OFFERS[offersMade]!, answer: answers[offersMade]! };
};
