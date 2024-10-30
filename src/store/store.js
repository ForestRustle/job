'use client';
import { configureStore } from '@reduxjs/toolkit';
import modeSlice from './modeSlice';
import authorizationSlice from './authorizationSlice';
import pageSlice from './pageSlice';
import progressSlice from './progressSlice';
import modalSlice from './modalSlice';
import aboutSlice from './aboutSlice';
import formSlice from './formSlice';
import workPlaceSlice from './workPlaceSlice';
import educationPlaceSlice from './educationPlaceSlice';
import formDataSlice from './formDataSlice';
import calendarSlice from './calendarSlice';
import resumeDataSlice from './resumeDataSlice';
import vacancyDataReducer from './vacancyDataSlice';
import addressSlice from './addressSlice';
import accountApplicantDataSlice from './accountApplicantDataSlice';
import pageReducer from './pageSliceAccount';
import headerSlice from './headerSlice';
import accountEmployerDataSlice from './accountEmployerDataSlice';
import CompanyVacanciesSlice from './CompanyVacanciesSlice';
import registrationSlice from './registrationSlice';
import UserChatsSlice from './chatsSlice';
import cityAndRegionSlice from './cityAndRegionSlice';
import autorizationAndRegistrationSlice from './backend/autorizationAndRegistrationSlice';
import favPageSlice from './favPageSlice';
import accountUserSlice from './API/accountUserSlice';

export const store = configureStore({
  reducer: {
    mode: modeSlice,
    authorization: authorizationSlice,
    page: pageSlice,
    progress: progressSlice,
    modal: modalSlice,
    about: aboutSlice,
    form: formSlice,
    workPlace: workPlaceSlice,
    educationPlace: educationPlaceSlice,
    formData: formDataSlice,
    calendar: calendarSlice,
    resumeData: resumeDataSlice,
    vacancyData: vacancyDataReducer,
    addresses: addressSlice,
    accountApplicantData: accountApplicantDataSlice,
    accountEmployerData: accountEmployerDataSlice,
    // page: pageReducer,
    header: headerSlice,
    pageSave: pageReducer,
    vacancies: CompanyVacanciesSlice,
    citiesAndRegions: cityAndRegionSlice,

    favPage: favPageSlice,
    userChats: UserChatsSlice,

    registration: registrationSlice,
    autorizationAndRegistration: autorizationAndRegistrationSlice,
    accountUser: accountUserSlice,
  },
  devTools: true,
});

export default store;
