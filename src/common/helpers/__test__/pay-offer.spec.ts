import { expect, it } from 'vitest';
import { payOffer } from '@/common/helpers/pay-offer';

it('asks for more each time, and always gets a no', () => {
  expect([0, 1, 2, 3].map((offersMade) => payOffer(offersMade).nextOffer)).toEqual([
    'Pay ₹50,000 to go first',
    'Pay ₹5 lakh to go first',
    'Pay ₹1 crore to go first',
    'Take it back',
  ]);
  expect(payOffer(0).answer).toBe('');
  expect(payOffer(1).answer).toBe('No, thank you. Nobody moved.');
  expect(payOffer(2).answer).toBe('Still no. It plays on 27 March, so it waits.');
});

it('tells an organizer that their own show stays in front', () => {
  expect(payOffer(1, 'Garba till 2').answer).toBe('No, thank you. Garba till 2 stays in front.');
  expect(payOffer(2, 'Garba till 2').answer).toBe('Still no. They play on 27 March, so they wait.');
});
