/**
 * Формирует параметры для API запроса из данных Redux store
 * @param {Object} filterData - данные фильтров из Redux store
 * @param {boolean} forVacancy - флаг, указывающий тип страницы (true - вакансии, false - резюме)
 * @returns {Object} объект с параметрами для API запроса
 */
export const buildFilterParamsFromRedux = (filterData, forVacancy) => {
    let params = {};

    // Профессия/должность
    if (filterData.profession) {
        forVacancy
            ? (params.position = filterData.profession)
            : (params.job_title = filterData.profession);
    }

    // Город
    if (filterData.city && filterData.city !== 'Любой город') {
        params.city = filterData.city;
    }

    // График работы
    if (filterData.schedule && filterData.schedule.length > 0) {
        forVacancy
            ? (params.work_schedule = filterData.schedule)
            : (params.schedule = filterData.schedule);
    }

    // Опыт работы
    if (filterData.experience.experience_from) {
        params.experience_from = filterData.experience.experience_from;
    }
    if (filterData.experience.experience_to) {
        params.experience_to = filterData.experience.experience_to;
    }
    if (!forVacancy && filterData.experience.no_experience === true) {
        params.no_experience = filterData.experience.no_experience;
    }

    // Зарплата
    if (filterData.salary_from) {
        forVacancy
            ? (params.salary_from = filterData.salary_from)
            : (params.salary = filterData.salary_from);
    }

    // Формат работы
    if (filterData.work_format && filterData.work_format.length > 0) {
        params.work_format = filterData.work_format;
    }

    // Образование
    if (filterData.education && filterData.education.length > 0) {
        params.education = filterData.education;
    }

    return params;
};
