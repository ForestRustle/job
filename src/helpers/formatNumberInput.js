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
