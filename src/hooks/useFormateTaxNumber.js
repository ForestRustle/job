export const useFormateTaxNumber = (number) => {
  const cleanedNumber = String(number).replace(/\D/g, '');
  if (cleanedNumber.length === 9) {
    return `${cleanedNumber.slice(0, 2)} ${cleanedNumber.slice(
      2,
      4
    )} ${cleanedNumber.slice(4, 7)} (${cleanedNumber.slice(7, 9)})`;
  } else if (cleanedNumber.length === 7) {
    return `${cleanedNumber.slice(0, 2)} ${cleanedNumber.slice(
      2,
      4
    )} ${cleanedNumber.slice(4, 7)}`;
  }

  return cleanedNumber;
};
