const applicantId = '1';
const employerId = '1';

//! нужна функция для автоапдейта индексов
//! или нужно передавать индекс как аргумент

export const linkHrefCreateResume = `/applicant/${applicantId}/createResume`;
//   = (applicantId) => {
//   return `/applicant/${applicantId}/createResume`;
// };

export const linkHrefCreateVacancy = `/employer/${employerId}/createVacancy`;
//   = (employerId) => {
//   return `/employer/${employerId}/createVacancy`;
// };

export const linkHrefApplicantAccount = `/applicant/${applicantId}/account`;
// = (applicantId) => {
//   return `/applicant/${applicantId}/account`;
// };

export const linkHrefApplicantFav = `/applicant/${applicantId}/favorites`;
//  = (applicantId) => {
//   return `/applicant/${applicantId}/favorites`;
// };

export const linkHrefApplicantChat = `/applicant/${applicantId}/chat`;
//   = (applicantId) => {
//   return `/applicant/${applicantId}/chat`;
// };

export const linkHrefApplicantAboutEmployersVacancies = `/applicant/${applicantId}/chat/aboutEmployer/employerVacancies`;
//   = (applicantId) => {
//   return `/applicant/${applicantId}/chat/aboutEmployer/employerVacancies`;
// };

export const linkHrefApplicantAboutEmployer = `/applicant/${applicantId}/chat/aboutEmployer`;
// = (applicantId) => {
//   return `/applicant/${applicantId}/chat/aboutEmployer`;
// };

export const linkHrefEmployerAccount = `/employer/${employerId}/account`;
// = (employerId) => {
//   return `/employer/${employerId}/account`;
// };

export const linkHrefEmployerChat = `/employer/${employerId}/chat`;
//   = (employerId) => {
//   return `/employer/${employerId}/chat`;
// };

export const linkHrefVacancies = `/vacancies`;

export const linkHrefResumes = `/resumes`;

export const linkHrefVacanciesFilter = `/vacancies/filter`;

export const linkHrefResumesFilter = `/resumes/filter`;
