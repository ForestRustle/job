export const useFormatePhone = (number) => {
    if (!number) return '';

    const digits = number.replace(/\D/g, '');

    if ((digits.startsWith('7') || digits.startsWith('8')) && digits.length === 11) {
        const normalized = digits.startsWith('8') ? '7' + digits.slice(1) : digits;

        return `+7 (${normalized.slice(1, 4)}) ${normalized.slice(4, 7)} ${normalized.slice(7, 9)} ${normalized.slice(9, 11)}`;
    }

    return number.startsWith('+') ? number : `+${digits}`;
};
