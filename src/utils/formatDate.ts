export const formatDate = (yearBuilt?: string): string => {
  if (!yearBuilt) {
    return '';
  }

  const [day, month, year] = yearBuilt
    .split('-')
    .map((part) => parseInt(part, 10));

  const date = new Date(year + 2000, month - 1, day);

  const formattedDate = date.toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return formattedDate;
};
