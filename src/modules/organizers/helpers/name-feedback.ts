export const MAX_NAME_LENGTH = 32;

export const nameFeedback = (typedName: string | null): string => {
  if (typedName === null) {
    return 'Not open yet. Opening a store will be free.';
  }
  if (typedName.trim() === '') {
    return 'Even a poster needs a name.';
  }
  return typedName.length === MAX_NAME_LENGTH
    ? 'Poster full.'
    : "Your poster. Same size as the stadium's.";
};
