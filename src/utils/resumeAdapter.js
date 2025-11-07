/**
 * Адаптирует данные резюме к формату вакансии для использования с VacancyCard
 * @param {Object} resume - Объект резюме
 * @returns {Object} - Адаптированный объект в формате вакансии
 */
export const adaptResumeToVacancy = (resume) => {
  if (!resume) {
    return null;
  }

  // Вычисляем experience_from и experience_to из total_exp
  let experience_from = 0;
  let experience_to = 0;
  
  if (resume.total_exp) {
    // Предполагаем, что total_exp это строка вида "X лет Y месяцев" или число
    const expMatch = String(resume.total_exp).match(/(\d+)/);
    if (expMatch) {
      experience_to = parseInt(expMatch[1], 10);
    }
  }

  // Адаптируем структуру резюме к формату вакансии
  return {
    id: resume.id,
    position: resume.job_title || 'Без названия',
    salary_from: resume.salary || 0,
    city: resume.city || '',
    remote_is_available: resume.remote_is_available || false,
    experience_from: experience_from,
    experience_to: experience_to,
    no_experience: resume.no_experience || false,
    is_active: resume.is_active || true, 
    is_moderated: resume.is_moderated || false, 
    is_archieved: resume.is_archieved || false, 
    created_at: resume.date_of_creation || new Date().toISOString(),
    activated_at: resume.date_of_creation || new Date().toISOString(),
    archived_at: null,
    // Сохраняем оригинальные данные резюме для возможного использования
    _originalResume: resume,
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

