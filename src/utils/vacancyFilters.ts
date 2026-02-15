/**
 * Хелпер для фильтрации вакансий по различным критериям
 */

/**
 * Фильтрует вакансии по статусу активности
 * @param {Array} vacancies
 * @param {boolean} isActive
 * @returns {Array}
 */
export const filterByActiveStatus = (vacancies, isActive) => {
    return vacancies.filter((item) => item.is_active === isActive);
};

/**
 * Фильтрует вакансии по статусу архивирования
 * @param {Array} vacancies
 * @param {boolean} isArchived
 * @returns {Array}
 */
export const filterByArchiveStatus = (vacancies, isArchived) => {
    return vacancies.filter((item) => item.is_archieved === isArchived);
};

/**
 * Фильтрует вакансии по статусу модерации
 * @param {Array} vacancies
 * @param {boolean} isModerated
 * @returns {Array}
 */
export const filterByModerationStatus = (vacancies, isModerated) => {
    return vacancies.filter((item) => item.is_moderated === isModerated);
};

/**
 * Фильтрует вакансии по типу (для CompanyVacancies)
 * @param {Array} vacancies
 * @param {string} filterType
 * @returns {Array}
 */
export const filterVacanciesByType = (vacancies, filterType) => {
    switch (filterType) {
        case 'all':
            return vacancies;
        case 'active':
            return filterByActiveStatus(vacancies, true);
        case 'archived':
            return filterByArchiveStatus(vacancies, true);
        case 'moderated':
            return filterByModerationStatus(vacancies, true);
        default:
            return vacancies;
    }
};

/**
 * Получает все отфильтрованные массивы вакансий для CompanyVacancies
 * @param {Array} vacanciesList
 * @returns {Object}
 */
export const getAllFilteredVacancies = (vacanciesList) => {
    return {
        allVacancies: vacanciesList,
        activeVacancies: filterByActiveStatus(vacanciesList, true),
        archivedVacancies: filterByArchiveStatus(vacanciesList, true),
        moderatedVacancies: filterByModerationStatus(vacanciesList, true),
    };
};

/**
 * Фильтрует вакансии по городу
 * @param {Array} vacancies
 * @param {string} city
 * @returns {Array}
 */
export const filterByCity = (vacancies, city) => {
    if (!city || city === 'Любой город') return vacancies;
    return vacancies.filter((item) => item.city === city);
};

/**
 * Фильтрует вакансии по должности/позиции
 * @param {Array} vacancies
 * @param {string} position
 * @returns {Array}
 */
export const filterByPosition = (vacancies, position) => {
    if (!position) return vacancies;
    return vacancies.filter((item) =>
        item.position?.toLowerCase().includes(position.toLowerCase())
    );
};

/**
 * Комбинированная фильтрация вакансий
 * @param {Array} vacancies
 * @param {Object} filters
 * @returns {Array}
 */
export const filterVacancies = (vacancies, filters = {}) => {
    let filteredVacancies = [...vacancies];

    // Фильтрация по типу
    if (filters.type) {
        filteredVacancies = filterVacanciesByType(filteredVacancies, filters.type);
    }

    // Фильтрация по городу
    if (filters.city) {
        filteredVacancies = filterByCity(filteredVacancies, filters.city);
    }

    // Фильтрация по должности
    if (filters.position) {
        filteredVacancies = filterByPosition(filteredVacancies, filters.position);
    }

    return filteredVacancies;
};
