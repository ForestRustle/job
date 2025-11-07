/**
 * Вычисляет общий опыт работы из массива experience с учетом перекрывающихся периодов
 * @param {Array} experienceArray - Массив объектов опыта работы
 * @returns {Object} - Объект с годами и месяцами опыта {years: number, months: number}
 */
const calculateExperienceFromArray = (experienceArray) => {
  if (!experienceArray || !Array.isArray(experienceArray) || experienceArray.length === 0) {
    return { years: 0, months: 0 };
  }

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1; // getMonth() возвращает 0-11

  // Подготовка периодов: нормализуем даты и фильтруем некорректные
  const periods = experienceArray
    .filter((exp) => exp.start_year && exp.start_month)
    .map((exp) => {
      let endYear = exp.end_year;
      let endMonth = exp.end_month;

      // Если to_date = true, используем текущую дату
      if (exp.to_date === true || exp.to_date === 'true') {
        endYear = currentYear;
        endMonth = currentMonth;
      }

      // Если end_year или end_month отсутствуют, пропускаем этот период
      if (!endYear || !endMonth) {
        return null;
      }

      return {
        startYear: exp.start_year,
        startMonth: exp.start_month,
        endYear: endYear,
        endMonth: endMonth,
      };
    })
    .filter((period) => period !== null);

  if (periods.length === 0) {
    return { years: 0, months: 0 };
  }

  let totalMonths = 0; // Общее количество месяцев опыта
  let overlappingMonths = 0; // Аккумулируем перекрывающиеся месяцы
  let previousEndDateMs = null; // Дата конца предыдущего периода в миллисекундах

  // Проходимся по всем периодам
  for (let i = 0; i < periods.length; i++) {
    const period = periods[i];
    
    // 1. Вычисляем количество месяцев для текущего периода
    const yearsDiff = period.endYear - period.startYear;
    const monthsDiff = period.endMonth - period.startMonth;
    const periodMonths = yearsDiff * 12 + monthsDiff;
    
    if (periodMonths > 0) {
      totalMonths += periodMonths;
    }

    // 2. Сохраняем дату конца текущего периода в миллисекундах (с 1970 года)
    const currentEndDate = new Date(period.endYear, period.endMonth - 1);
    const currentEndDateMs = currentEndDate.getTime();

    // 3. Если это не первый период, проверяем перекрытие
    if (previousEndDateMs !== null) {
      const currentStartDate = new Date(period.startYear, period.startMonth - 1);
      const currentStartDateMs = currentStartDate.getTime();
      
      // Если дата начала текущего периода меньше даты конца предыдущего периода
      if (currentStartDateMs < previousEndDateMs) {
        // Вычисляем перекрытие: берем минимум из концов периодов
        // Это нужно для случая, когда текущий период вложен в предыдущий
        const overlapEndDateMs = Math.min(previousEndDateMs, currentEndDateMs);
        
        // Вычисляем разницу в миллисекундах от начала текущего до конца перекрытия
        const overlapMilliseconds = overlapEndDateMs - currentStartDateMs;
        
        // Переводим миллисекунды в месяцы
        // 1 месяц ≈ 30.44 дней ≈ 2,629,746,000 миллисекунд
        const millisecondsInMonth = 30.44 * 24 * 60 * 60 * 1000;
        const overlapMonths = Math.round(overlapMilliseconds / millisecondsInMonth);
        
        // Аккумулируем перекрывающиеся месяцы
        overlappingMonths += overlapMonths;
      }
    }

    // 4. Обновляем дату конца предыдущего периода
    // Если текущий период заканчивается позже предыдущего, обновляем
    if (previousEndDateMs === null || currentEndDateMs > previousEndDateMs) {
      previousEndDateMs = currentEndDateMs;
    }
  }

  // 5. Вычитаем перекрывающиеся месяцы из общего опыта
  const finalMonths = Math.max(0, totalMonths - overlappingMonths);
  
  // Переводим в годы и месяцы
  const years = Math.floor(finalMonths / 12);
  const months = finalMonths % 12;

  return { years: years, months: months };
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
    exp_total: calculateExperienceFromArray(resume.experience) || { years: 0, months: 0 },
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

