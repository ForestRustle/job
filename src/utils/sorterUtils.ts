// Функция для склонения слова "вакансия" по числам
export const getDeclension = (count, isVacancy) => {
    if (isVacancy) {
        if (count % 10 === 1 && count % 100 !== 11) return `${count} вакансия`;
        if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100))
            return `${count} вакансии`;
        return `${count} вакансий`;
    } else {
        return `${count} резюме`;
    }
};

// Форматирование отображения опыта работы
export const showExperience = (from, to, no_experience = false) => {
    if (no_experience) return 'Без опыта';

    if (!from && !to && !no_experience) {
        return '';
    }

    // до ...
    if (to && !from && Number(to) === 1) {
        return `До ${to} года`;
    }
    if (to && !from && Number(to) > 1) {
        return `До ${to} лет`;
    }

    // от ....
    if (!to && from && Number(from) === 1) {
        return `От ${from} года`;
    }
    if (!to && from && Number(from) > 1) {
        return `От ${from} лет`;
    }

    // от ... до ...
    if (to && from) {
        return `От ${from} до ${to} лет`;
    }

    if (no_experience) {
        return 'Без опыта';
    }

    return '';
};

// Преобразование выбранных опций в массив ID
export const selectedOptions = (array, formSelected) => {
    return array
        .map((option, index) => {
            return formSelected.includes(option) ? String(index + 1) : null;
        })
        .filter(Boolean);
};

// Парсинг опыта работы
export const parseExperience = (experience) => {
    if (!experience || experience.toLowerCase() === 'нет опыта' || experience === null) {
        return 0;
    }

    const years = experience.match(/(\d+)\s*(года|лет?)/)?.[1] || 0;
    const months = experience.match(/(\d+)\s*месяц/)?.[1] || 0;

    return Number(years) + Number(months) / 12;
};

// Парсинг зарплаты
export const parseSalary = (item) => {
    if ('salary' in item) return item.salary ? Number(item.salary) : 0;
    if ('salary_from' in item && 'salary_to' in item) {
        return (
            (Number(item.salary_from) + Number(item.salary_to)) / 2 ||
            Number(item.salary_from) ||
            Number(item.salary_to) ||
            0
        );
    }
    return 0;
};

// Форматирование зарплаты с валидацией и ограничениями
export const formatSalary = (value) => {
    if (value === null || value === undefined) return '';
    const str = String(value).replace(/\s/g, ''); // убрать пробелы перед форматированием
    return str.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
};

// Функция сортировки данных
export const sortData = (data, value) => {
    if (!Array.isArray(data)) {
        console.error('Expected data to be an array, but got:', data);
        return [];
    }

    let newData = [...data];
    switch (value) {
        case 'date':
            return newData.sort((a, b) => new Date(b.date) - new Date(a.date));
        case 'salaryDesc':
            return newData.sort((a, b) => parseSalary(b) - parseSalary(a));
        case 'salaryAsc':
            return newData.sort((a, b) => parseSalary(a) - parseSalary(b));
        case 'experienceDesc':
            return newData.sort(
                (a, b) => parseExperience(b.total_exp) - parseExperience(a.total_exp)
            );
        case 'experienceAsc':
            return newData.sort(
                (a, b) => parseExperience(a.total_exp) - parseExperience(b.total_exp)
            );
        default:
            return newData;
    }
};
