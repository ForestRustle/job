const applicantId = 1;
const employerId = 1;

export const linkHrefCreateResume =
  //   = (applicantId) => {
  //   return `/applicant/${applicantId}/createResume`;
  // };
  `/applicant/${applicantId}/createResume`;

export const linkHrefCreateVacancy =
  //   = (employerId) => {
  //   return `/employer/${employerId}/createVacancy`;
  // };
  `/employer/${employerId}/createVacancy`;

export const linkHrefApplicantAccount = (applicantId) => {
  return `/applicant/${applicantId}/account`;
};
//= `/applicant/${applicantId}/account`;

export const linkHrefApplicantFavexport = (applicantId) => {
  return `/applicant/${applicantId}/favorites`;
};
//=  `/applicant/${applicantId}/favorites`;

export const linkHrefChat = (applicantId) => {
  return `/applicant/${applicantId}/chat`;
};
//= `/applicant/${applicantId}/chat`;

export const linkHrefApplicantAboutEmployersVacancies = (applicantId) => {
  return `/applicant/${applicantId}/chat/aboutEmployer/employerVacancies`;
};
//= `/applicant/${applicantId}/chat/aboutEmployer/employerVacancies`;

export const linkHrefApplicantAboutEmployer = (applicantId) => {
  return `/applicant/${applicantId}/chat/aboutEmployer`;
};
//  = `/applicant/`${applicantId}/chat/aboutEmployer`;

export const linkHrefEmployerAccount = (employerId) => {
  return `/employer/${employerId}/account`;
};
//= `/employer/`${employerId}/account`;

export const linkHrefEmployerChat = (employerId) => {
  return `/employer/${employerId}/chat`;
};
//  = `/employer/`${employerId}/chat`;

export const linkHrefVacancies = `/vacancies`;

export const linkHrefResumes = `/resumes`;

export const linkHrefVacanciesFilter = `/vacancies/filter`;

export const linkHrefResumesFilter = `/resumes/filter`;
