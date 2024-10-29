"use client";
import { configureStore } from "@reduxjs/toolkit";
import CompanyVacanciesSlice from "./CompanyVacanciesSlice";
import aboutSlice from "./aboutSlice";
import accountApplicantDataSlice from "./accountApplicantDataSlice";
import accountEmployerDataSlice from "./accountEmployerDataSlice";
import addressSlice from "./addressSlice";
import authorizationSlice from "./authorizationSlice";
import calendarSlice from "./calendarSlice";
import educationPlaceSlice from "./educationPlaceSlice";
import formDataSlice from "./formDataSlice";
import formSlice from "./formSlice";
import headerSlice from "./headerSlice";
import modalSlice from "./modalSlice";
import modeSlice from "./modeSlice";
import pageSlice from "./pageSlice";
import pageReducer from "./pageSliceAccount";
import progressSlice from "./progressSlice";
import resumeDataSlice from "./resumeDataSlice";
import vacancyDataReducer from "./vacancyDataSlice";
import workPlaceSlice from "./workPlaceSlice";
import favPageSlice from "./favPageSlice"

import UserChatsSlice from './chatsSlice';

import cityAndRegionSlice from './cityAndRegionSlice';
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
  },
  devTools: true,
});

export default store;
