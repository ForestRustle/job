/**
 * Вычисляет общий опыт работы из массива experience с учетом перекрывающихся периодов
 * @param {Array} experienceArray - Массив объектов опыта работы
 * @returns {Object} - Объект с experience_from и experience_to (в годах)
 */
const calculateExperienceFromArray = (experienceArray) => {
  if (!experienceArray || !Array.isArray(experienceArray) || experienceArray.length === 0) {
    return { exp_total: 0 };
  }

  //TODO: Implement the logic to calculate the total experience from the experience array
  return 32;
};


export const adaptResumeToVacancy = (resume) => {
  if (!resume) {
    return null;
  }

  // Адаптируем структуру резюме к формату вакансии
  return {
    id: resume.id,
    position: resume.job_title || 'Без названия',
    salary_from: resume.salary || 0,
    city: resume.city || '',
    remote_is_available: resume.remote_is_available || false,
    no_experience: resume.no_experience || false,
    is_active: resume.is_active || true, 
    is_moderated: resume.is_moderated || false, 
    is_archieved: resume.is_archieved || false, 
    created_at: resume.date_of_creation || new Date().toISOString(),
    activated_at: resume.date_of_creation || new Date().toISOString(),
    archived_at: null,
    // Добавляем массив experience для возможного использования
    exp_total: calculateExperienceFromArray(resume.experience) || 0,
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

