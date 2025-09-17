// //добавление пробелов в числах 
export const formatNumWithSpaces = (num) => {
    if (typeof num !== "number") return num;
    return num.toLocaleString("en-US").replace(/,/g, " ");
};
//

// функция для обратного преобразования
export const removeNumSpaces = (str) => {
    if (typeof str !== "string") return str;
    return Number(str.replace(/\s/g, ""));
};

export const filterDigitsOnly = (value) => String(value).replace(/\D/g, '');

export const formatTelInput = (raw, prevValue) => {
    let v = raw.replace(/[^\d+\-() ]/g, '').replace(/\s+/g, ' ').trim();

    if ((prevValue ?? '') === '' && v === '8') {
        v = '+7 ';
    }

    if (v.startsWith('8')) {
        v = '+7' + v.slice(1);
    }

    if (v.startsWith('+')) {
        return v.trimStart();
    }

    if (v === '') return '';

    return '+' + v.trimStart();
};

export const normalizeTelForSubmit = (phone) => {
    if (!phone) return phone;
    const digits = phone.replace(/\D/g, '');
    return digits.startsWith('7') || digits.startsWith('8')
        ? '+7' + digits.slice(1)
        : '+' + digits;
}