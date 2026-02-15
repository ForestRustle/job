export const errorEmpty = `Заполните поле`;

export const errorMinSymbols = (amount) => {
    return `Введите не менее ${amount} символов`;
};
export const errorMaxSymbols = (amount) => {
    return `Введите не более ${amount} символов`;
};
export const errorSymbol = `Вы ввели недопустимый символ`;
export const errorSymbolinAddress = `Допустимые символы в адресе - . , № " ( ) /`;
export const errorSymbolinCompanyName = `Допустимые символы в названии компании ' " & + = > < * # % $ ( ) [ ] { } / ! ? @ ~ | - _ — `;
export const errorFileFormat = `Файл данного формата не поддерживается`;

export const errorFileSize = (amount) => {
    return `Файл не должен превышать ${amount} Мб`;
};
export const errorPhoneFormat = `Допустимые символы: цифры, пробелы, +, -, ()`;

export const errorEmailFormat = `Введите адрес почты в формате example@domain.com`;

// !по figma
export const errorUserAge = `Вам меньше 16 лет`;

// !по спецификации
// export const errorUserAge = `Минимальный возраст для регистрации 16 лет`;

export const errorBirthYear = `Введите корректный год рождения`;
export const errorBirthDay = `Введите корректный день рождения`;
export const errorBirthMonth = `Введите корректный месяц рождения`;

//нет в спец-ции
export const errorChoice = `Значение не выбрано`;
export const errorUrlFormat = `Введите ссылку в формате URL`;
export const errorTaxNumberFormat = 'Некорректно введен налоговый номер (10-12 цифр)';
export const errorInnFormat = 'ИНН должен содержать 10 или 12 цифр';
export const errorMaxSalary = (amount) => {
    return `Максимальное значение поля ${amount}`;
};
export const errorDifference = `Значение «от» не может превышать значение «до»`;
export const errorExperienceRange = (firstCount, secondCount, field = '') => {
    return `Введите в поле ${field} значение от ${firstCount} до ${secondCount}`;
};

export const errorXSSDetected = `Обнаружен потенциально опасный контент. Пожалуйста, удалите скрипты и HTML-теги.`;
