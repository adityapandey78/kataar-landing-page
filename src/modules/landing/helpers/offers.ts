const ASKS = ['Pay ₹50,000 to go first', 'Pay ₹5 lakh to go first', 'Pay ₹1 crore to go first', 'Take it back'];

/** What the button asks for after so many offers, and the answer to the last one. `mine` is the visitor's own show, if they have one here. */
export function offer(offers: number, mine?: string): { asks: string; answer: string } {
  const answers = ['', mine ? `No, thank you. ${mine} stays in front.` : 'No, thank you. Nobody moved.', `Still no. ${mine ? 'They play' : 'It plays'} on 27 March, so ${mine ? 'they wait' : 'it waits'}.`, 'Uncle tried a box of sweets. Also no.'];
  return { asks: ASKS[offers]!, answer: answers[offers]! };
}
