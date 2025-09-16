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
    let v = raw.replace(/[^\d+\-() ]/g, '').replace(/\s+/g, ' ');

    if ((prevValue ?? '') === '' && v === '8') {
        v = '+7 ';
    }

    if (v.startsWith('+7')) {
        if (!v.includes('(')) {
            v = v.replace(/^\+7\s*/, '+7 (');
        }
        const match = v.match(/^\+7 \((\d{3})$/);
        if (match) {
            v += ') ';
        }
        return v.trimStart();
    }

    if (v.startsWith('8')) {
        v = v.replace(/^8/, '+7');
        if (!v.includes('(')) {
            v = v.replace(/^\+7\s*/, '+7 (');
        }
        const match = v.match(/^\+7 \((\d{3})$/);
        if (match) {
            v += ') ';
        }
        return v.trimStart();
    }

    if (v.startsWith('+')) {
        return v.trimStart();
    }

    return '+' + v.trimStart();
};

export const normalizeTelForSubmit = (phone) => {
    if (!phone) return phone;
    const digits = phone.replace(/\D/g, '');
    return digits.startsWith('7') || digits.startsWith('8')
        ? '+7' + digits.slice(1)
        : '+' + digits;
}