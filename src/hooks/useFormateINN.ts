export const useFormateINN = (taxNumber) => {
    if (!taxNumber) return '';

    const digitsOnly = String(taxNumber).replace(/\D/g, '').slice(0, 12);

    // Для ИНН из 12 цифр (ИП, физ. лицо)
    // if (digitsOnly.length === 12) {
    // 	return `${digitsOnly.slice(0, 2)} ${digitsOnly.slice(2, 4)} ${digitsOnly.slice(4, 10)} ${digitsOnly.slice(10, 12)}`;
    // }

    // // Для ИНН из 10 цифр (юр. лицо, организации)
    // if (digitsOnly.length === 10) {
    // 	return `${digitsOnly.slice(0, 2)} ${digitsOnly.slice(2, 4)} ${digitsOnly.slice(4, 10)}`;
    // }

    // Возвращаем только цифры для незавершенного ввода
    return digitsOnly;
};
