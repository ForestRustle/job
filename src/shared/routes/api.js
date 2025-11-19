
export const API_ROUTES = {
  RESUME: {
    LIST: '/resume/list/',
    MY_RESUMES: '/resume/my-resumes/',
    DETAIL: (id) => `/resume/detail/${id}/`,
    CREATE: '/resume/resume/',
    UPDATE: (id) => `/resume/resume/${id}/`,
    DELETE: (id) => `/resume/resume/${id}/`,
    
    // Обучение и курсы
    TRAINING: '/resume/training/',
    TRAINING_BY_ID: (id) => `/resume/training/${id}/`,
    TRAINING_DELETE: (id) => `/resume/training/delete/${id}/`,
    
    // Портфолио
    PORTFOLIO: '/resume/portfolio/',
    PORTFOLIO_BY_ID: (id) => `/resume/portfolio/${id}/`,
    PORTFOLIO_DELETE: (id) => `/resume/portfolio/delete/${id}/`,
    
    // Языки
    LANGUAGE: '/resume/language/',
    LANGUAGE_BY_ID: (id) => `/resume/language/${id}/`,
    LANGUAGE_DELETE: (id) => `/resume/language/delete/${id}/`,
    
    // Образование
    EDUCATION: '/resume/education/',
    EDUCATION_BY_ID: (id) => `/resume/education/${id}/`,
    EDUCATION_DELETE: (id) => `/resume/education/delete/${id}/`,
    
    // Опыт работы
    EXPERIENCE: '/resume/experience/',
    EXPERIENCE_BY_ID: (id) => `/resume/experience/${id}/`,
    EXPERIENCE_DELETE: (id) => `/resume/experience/delete/${id}/`,
  },
  
  VACANCY: {
    // Для соискателей
    APPLICANT_LIST: '/vacancies/applicant/',
    APPLICANT_DETAIL: (id) => `/vacancies/applicant/${id}`,
    
    // Для работодателей
    EMPLOYER_LIST: '/vacancies/employer/',
    EMPLOYER_DETAIL: (id) => `/vacancies/employer/${id}/`,
    EMPLOYER_CREATE: '/vacancies/employer/',
    EMPLOYER_UPDATE: (id) => `/vacancies/employer/${id}/`,
    EMPLOYER_DELETE: (id) => `/vacancies/employer/${id}/`,
    EMPLOYER_DELETE_ALL: '/vacancies/employer/delete_all/',
    EMPLOYER_DELETE_ALL_ARCHIVED: '/vacancies/employer/delete_all_archived/',
    
    // Общие
    BY_ID: (id) => `/vacancies/${id}/`,
    ADD_TO_FAVORITES: (id) => `/vacancies/${id}/favorite/`,
    REMOVE_FROM_FAVORITES: (id) => `/vacancies/${id}/favorite/`,
  },
  
  AUTH: {
    NEXT_STEP: '/auth/next-step/',
    LOGIN: '/login/',
    REFRESH: '/login/refresh/',
    LOGOUT: '/auth/logout/',
    RESTORE_PASSWORD: '/restore-password/',
    RESTORE_PASSWORD_CONFIRM: '/restore-password/confirm/',
    RESTORE_PASSWORD_COMPLETE: '/restore-password/complete/',
    RESTORE_PASSWORD_RESEND: '/restore-password/resend-code/',
  },
  
  REGISTRATION: {
    APPLICANT: '/registration/applicant/',
    EMPLOYER: '/registration/employer/',
    VERIFY: '/registration/verify/',
    RESEND_CODE: '/resend-code/',
  },
  
  USER: {
    APPLICANT_BY_ID: (id) => `/applicant/${id}/`,
    EMPLOYER_BY_ID: (id) => `/employer/${id}/`,
    APPLICANT_DELETE: (id) => `/applicant/${id}/delete/`,
    EMPLOYER_DELETE: (id) => `/employer/${id}/delete/`,
  },
  
  CHAT: {
    LIST: '/chat/',
    MESSAGES: (chatId) => `/chat/${chatId}/messages/`,
    MESSAGE: '/chat/message/',
    MESSAGE_BY_CHAT_AND_ID: (chatId, messageId) => `/chat/${chatId}/message/${messageId}/`,
    MESSAGE_BY_CHAT_AND_ID_NO_SLASH: (chatId, messageId) => `/chat/${chatId}/message/${messageId}`,
  },
  
  REACTIONS: {
    LIST: '/reaction/',
    CREATE: '/reaction/',
    BY_ID: (id) => `/reaction/${id}/`,
  },
  
  FAVORITES: {
    VACANCIES: '/favorites/vacancies/',
    RESUMES: '/favorites/resumes/',
    ADD_VACANCY: '/favorites/vacancies/add/',
    REMOVE_VACANCY: (id) => `/favorites/vacancies/${id}/remove/`,
    ADD_RESUME: '/favorites/resumes/add/',
    REMOVE_RESUME: (id) => `/favorites/resumes/${id}/remove/`,
  },
};
