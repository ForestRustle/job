// export const useFormateTaxNumber = (number) => {
//   const cleanedNumber = String(number).replace(/\D/g, '');

//   // Для формата "XX XX XXXXXX (XX)"
//   if (cleanedNumber.length === 12) {
//     return `${cleanedNumber.slice(0, 2)} ${cleanedNumber.slice(
//       2,
//       4
//     )} ${cleanedNumber.slice(4, 10)} (${cleanedNumber.slice(10, 12)})`;
//   }

//   // Для формата "XX XX XXXXXX"
//   if (cleanedNumber.length === 10) {
//     return `${cleanedNumber.slice(0, 2)} ${cleanedNumber.slice(
//       2,
//       4
//     )} ${cleanedNumber.slice(4, 10)}`;
//   }

//   return cleanedNumber;
// };

export const useFormateINN = (taxNumber) => {
	if (!taxNumber) return "";

	// Удаляем все нецифровые символы
	const digitsOnly = taxNumber.replace(/\D/g, "");

	// Если 4 цифры и больше, добавляем пробелы
	if (digitsOnly.length >= 5) {
		// Добавляем пробел после первых 2 цифр и после следующих 2 цифр
		return digitsOnly.replace(/^(\d{2})(\d{2})(.*)$/, "$1 $2 $3").trim();
	} else if (digitsOnly.length > 2) {
		// Если только 3-4 цифры, добавляем только один пробел
		return digitsOnly.replace(/^(\d{2})(.*)$/, "$1 $2");
	} else {
		// Если 2 цифры или меньше, возвращаем как есть
		return digitsOnly;
	}
};
