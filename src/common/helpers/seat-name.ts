export const SEATS_IN_ROW = 8;

const FIRST_ROW_LETTER = 'A'.codePointAt(0)!;

export const rowAndNumber = (seat: number): { row: string; number: number } => ({
  row: String.fromCodePoint(FIRST_ROW_LETTER + Math.floor(seat / SEATS_IN_ROW)),
  number: (seat % SEATS_IN_ROW) + 1,
});

export const seatName = (seat: number): string => {
  const { row, number } = rowAndNumber(seat);
  return `Row ${row}, seat ${number}`;
};
