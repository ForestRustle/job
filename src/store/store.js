"use client";
import { configureStore } from "@reduxjs/toolkit";
import CompanyVacanciesSlice from "./CompanyVacanciesSlice";
import aboutSlice from "./aboutSlice";
import accountApplicantDataSlice from "./accountApplicantDataSlice";
import accountEmployerDataSlice from "./accountEmployerDataSlice";
import addressSlice from "./addressSlice";
import authorizationSlice from "./authorizationSlice";
import { apiSlice } from "./backend/apiSlice"; //api slice
import autorizationAndRegistrationSlice from "./backend/autorizationAndRegistrationSlice";
import calendarSlice from "./calendarSlice";
import UserChatsSlice from "./chatsSlice";
import cityAndRegionSlice from "./cityAndRegionSlice";
import educationPlaceSlice from "./educationPlaceSlice";
import formDataSlice from "./formDataSlice";
import formSlice from "./formSlice";
import headerSlice from "./headerSlice";
import modalSlice from "./modalSlice";
import modeSlice from "./modeSlice";
import pageSlice from "./pageSlice";
import pageReducer from "./pageSliceAccount";
import progressSlice from "./progressSlice";
import registrationSlice from "./registrationSlice";
import resumeDataSlice from "./resumeDataSlice";
import vacancyDataReducer from "./vacancyDataSlice";
import workPlaceSlice from "./workPlaceSlice";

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

    userChats: UserChatsSlice,

    registration: registrationSlice,
    autorizationAndRegistration: autorizationAndRegistrationSlice,
    [apiSlice.reducerPath]: apiSlice.reducer, //api
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware), // добавляем middleware для работы с query
  devTools: true,
});

export default store;
