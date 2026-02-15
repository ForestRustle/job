// Константы маршрутов для проверки pathname и навигации

// Маршруты аккаунта работодателя
export const EMPLOYER_ROUTES = {
    ACCOUNT_VACANCY: 'account/vacancy',
    ACCOUNT_VACANCY_EDIT: 'account/vacancy/edit',
    CREATE_VACANCY: 'createVacancy',
    ACCOUNT: 'account',
    CHAT: 'chat',
};

// Маршруты аккаунта соискателя
export const APPLICANT_ROUTES = {
    ACCOUNT: 'account',
    ACCOUNT_RESUMES: 'account/resumes',
    ACCOUNT_RESUME_EDIT: 'account/resume/edit',
    CREATE_RESUME: 'createResume',
    EDIT_RESUME: 'account/resume/edit',
    FAVORITES: 'favorites',
    CHAT: 'chat',
};

// Общие маршруты
export const COMMON_ROUTES = {
    VACANCIES: 'vacancies',
    RESUMES: 'resumes',
    VACANCIES_FILTER: 'vacancies/filter',
    RESUMES_FILTER: 'resumes/filter',
    ABOUT_COMPANY: 'aboutCompany',
    ABOUT_COMPANY_VACANCIES: 'aboutCompany/companyVacancies',
};

// Вспомогательные функции для проверки маршрутов
export const isVacancyRoute = (pathname) => {
    return Boolean(pathname.includes(EMPLOYER_ROUTES.ACCOUNT_VACANCY));
};

export const isVacancyEditMode = (pathname) => {
    return Boolean(pathname.includes(EMPLOYER_ROUTES.ACCOUNT_VACANCY_EDIT));
};

export const isVacancyCreateRoute = (pathname) => {
    return Boolean(pathname.includes(EMPLOYER_ROUTES.CREATE_VACANCY));
};

export const isResumeEditMode = (pathname) => {
    return Boolean(pathname.includes(APPLICANT_ROUTES.ACCOUNT_RESUME_EDIT));
};

export const isResumeCreateRoute = (pathname) => {
    return Boolean(pathname.includes(APPLICANT_ROUTES.CREATE_RESUME));
};

export const isEmployerRoute = (pathname) => {
    return Boolean(pathname.includes('/employer/'));
};

export const isApplicantRoute = (pathname) => {
    return Boolean(pathname.includes('/applicant/'));
};
