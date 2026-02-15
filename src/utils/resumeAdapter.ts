export const adaptResumeToVacancy = (resume) => {
    if (!resume) {
        return null;
    }

    // Адаптируем структуру резюме к формату вакансии
    return {
        id: resume.id,
        position: resume.job_title || 'Без названия',
        salary_from: resume.salary || 0,
        city: resume.location || '',
        is_active: resume.status == 'active' || true,
        updated_at: resume.updated_at || new Date().toISOString(),
        note: resume.note || '',
        exp_total: resume.total_exp ? resume.total_exp : 'Нет опыта',
    };
};

/**
 * Адаптирует массив резюме к формату вакансий
 * @param {Array} resumes - Массив объектов резюме
 * @returns {Array} - Массив адаптированных объектов в формате вакансий
 */
export const adaptResumesToVacancies = (resumes) => {
    if (!resumes || resumes.length === 0) {
        return [];
    }

    return resumes
        .map((resume) => adaptResumeToVacancy(resume))
        .filter((adapted) => adapted !== null);
};
