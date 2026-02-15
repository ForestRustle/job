// Опции для фильтра графика работы
export const scheduleOptions = [
    'Полный день',
    'Гибкий график',
    'Удалённая работа',
    'Сменный график',
    'Вахта',
];

// Опции для фильтра формата работы
export const formatOptions = [
    'Полная занятость',
    'Частичная занятость',
    'Стажировка',
    'Проектная работа',
];

// Опции для фильтра образования
export const educationOptions = ['Среднее', 'Средне специальное', 'Высшее', 'Не требуется'];

// Опции сортировки для вакансий
export const vacancySortingOptions = [
    { label: 'По дате', value: 'date' },
    { label: 'По убыванию зарплаты', value: 'salaryDesc' },
    { label: 'По возрастанию зарплаты', value: 'salaryAsc' },
];

// Опции сортировки для резюме
export const resumeSortingOptions = [
    { label: 'По дате', value: 'date' },
    { label: 'По убыванию зарплаты', value: 'salaryDesc' },
    { label: 'По возрастанию зарплаты', value: 'salaryAsc' },
    { label: 'По убыванию опыта', value: 'experienceDesc' },
    { label: 'По возрастанию опыта', value: 'experienceAsc' },
];

// Фильтры для вакансий
export const vacancyFilters = ['Зарплата', 'Опыт', 'Формат'];

// Фильтры для резюме
export const resumeFilters = ['Зарплата', 'График', 'Формат', 'Образование'];
