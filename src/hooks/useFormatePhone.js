export const useFormatePhone = (number) => {
  if (!number) return '';

  const cleaned = number.replace(/\D/g, '');

  if (cleaned.startsWith('+7')) {
    const digits = cleaned.replace(/\D/g, ''); // только цифры
    if (digits.length < 11) return `+7${digits.slice(1)}`;
    return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)} ${digits.slice(7, 9)} ${digits.slice(9, 11)}`;
  }

  if (cleaned.startsWith('8')) {
    const digits = '7' + cleaned.slice(1);
    if (digits.length < 11) return `+7${digits.slice(1)}`;
    return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)} ${digits.slice(7, 9)} ${digits.slice(9, 11)}`;
  }

  if (!cleaned.startsWith('+')) {
    return `+${cleaned}`;
  }

  return cleaned;
};
