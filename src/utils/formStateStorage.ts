/**
 * Утилиты для сохранения и получения состояний формы в localStorage
 */

/**
 * Сохраняет состояния page и step в localStorage
 * @param {number} page - Номер страницы
 * @param {number} step - Номер шага
 */
export const saveFormState = (page, step) => {
    localStorage.setItem('vacancyEditPage', page.toString());
    localStorage.setItem('vacancyEditStep', step.toString());
};

/**
 * Получает состояния page и step из localStorage
 * @returns {{page: number|null, step: number|null}} Объект с состояниями в виде чисел
 */
export const getFormState = () => {
    const page = localStorage.getItem('vacancyEditPage');
    const step = localStorage.getItem('vacancyEditStep');

    return {
        page: page ? Number(page) : null,
        step: step ? Number(step) : null,
    };
};

export const removeFormState = () => {
    localStorage.removeItem('vacancyEditStep');
    localStorage.removeItem('vacancyEditPage');
};
