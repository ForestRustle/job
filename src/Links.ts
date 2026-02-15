import { useUserId } from './hooks/useUserId';
import { EMPLOYER_ROUTES, APPLICANT_ROUTES, COMMON_ROUTES } from './constants/routes';

const applicantId = useUserId('access_token');
const employerId = useUserId('access_token');
class UrlBuilder {
    constructor(baseSegment, id) {
        this.baseSegment = baseSegment;
        this.id = id;
    }

    createPath(endpoint) {
        // return `/${this.baseSegment}/${this.id}/${endpoint}`.replace(/\/+/g, '/');
        return `/${this.baseSegment}/${endpoint}`.replace(/\/+/g, '/');
    }

    static createStaticPath(path) {
        return `/${path}`.replace(/\/+/g, '/');
    }
}

class ApplicantUrls extends UrlBuilder {
    constructor(applicantId) {
        super('applicant', applicantId);
    }

    get createResume() {
        return this.createPath(APPLICANT_ROUTES.CREATE_RESUME);
    }
    get editResume() {
        return this.createPath(APPLICANT_ROUTES.EDIT_RESUME);
    }
    get account() {
        return this.createPath(APPLICANT_ROUTES.ACCOUNT);
    }
    get favorites() {
        return this.createPath(APPLICANT_ROUTES.FAVORITES);
    }
    get chat() {
        return this.createPath(APPLICANT_ROUTES.CHAT);
    }
    get resumes() {
        return this.createPath(APPLICANT_ROUTES.ACCOUNT_RESUMES);
    }
}

class EmployerUrls extends UrlBuilder {
    constructor(employerId) {
        super('employer', employerId);
    }

    get createVacancy() {
        return this.createPath(EMPLOYER_ROUTES.CREATE_VACANCY);
    }
    get account() {
        return this.createPath(EMPLOYER_ROUTES.ACCOUNT);
    }
    get chat() {
        return this.createPath(EMPLOYER_ROUTES.CHAT);
    }
    get resume() {
        return this.createPath('chat/resume');
    }
    get editVacancy() {
        return this.createPath(EMPLOYER_ROUTES.ACCOUNT_VACANCY_EDIT);
    }
    get vacancy() {
        return this.createPath(EMPLOYER_ROUTES.ACCOUNT_VACANCY);
    }
}

const applicantUrls = new ApplicantUrls(applicantId);
const employerUrls = new EmployerUrls(employerId);

const staticUrls = {
    vacancies: UrlBuilder.createStaticPath(COMMON_ROUTES.VACANCIES),
    resumes: UrlBuilder.createStaticPath(COMMON_ROUTES.RESUMES),
    vacanciesFilter: UrlBuilder.createStaticPath(COMMON_ROUTES.VACANCIES_FILTER),
    resumesFilter: UrlBuilder.createStaticPath(COMMON_ROUTES.RESUMES_FILTER),
    aboutEmployer: UrlBuilder.createStaticPath(COMMON_ROUTES.ABOUT_COMPANY),
    aboutEmployersVacancies: UrlBuilder.createStaticPath(COMMON_ROUTES.ABOUT_COMPANY_VACANCIES),
};

export const {
    createResume: linkHrefCreateResume,
    editResume: linkHrefEditResume,
    account: linkHrefApplicantAccount,
    favorites: linkHrefApplicantFav,
    chat: linkHrefApplicantChat,
    resumes: linkHrefAccountResumes,
} = applicantUrls;

export const {
    createVacancy: linkHrefCreateVacancy,
    account: linkHrefEmployerAccount,
    chat: linkHrefEmployerChat,
    resume: linkHrefEmployerChatResume,
    editVacancy: linkHrefEditVacancy,
    vacancy: linkHrefAccountVacancy,
} = employerUrls;

export const {
    vacancies: linkHrefVacancies,
    resumes: linkHrefResumes,
    vacanciesFilter: linkHrefVacanciesFilter,
    resumesFilter: linkHrefResumesFilter,
    aboutEmployer: linkHrefApplicantAboutEmployer,
    aboutEmployersVacancies: linkHrefApplicantAboutEmployersVacancies,
} = staticUrls;
