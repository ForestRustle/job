// apiSlice.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "https://api.test.job.akatosphere.ru" }),
  endpoints: (builder) => ({
    getVacancies: builder.query({
      query: () => "/vacancies",
    }),
    getVacancyById: builder.query({
      query: (id) => `/vacancies/${id}`,
    }),
    postApplicantData: builder.mutation({
      query: (applicantData) => ({
        url: "/registration/applicant/",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: applicantData,
      }),
    }),
    postEmployerData: builder.mutation({
      query: (employerData) => ({
        url: "/registration/employer/",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: employerData,
      }),
    }),
    postVerifyData: builder.mutation({
      query: (verifyData) => ({
        url: "/registration/verify/",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: verifyData,
      }),
    }),
    postResendEmailData: builder.mutation({
      query: (email) => ({
        url: "/resend-code/",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: { email },
      }),
    }),
    postAuthorizationData: builder.mutation({
      query: (authorizationData) => ({
        url: "/login/",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: authorizationData,
      }),
    }),
    postAuthorizationRefreshData: builder.mutation({
      query: (authorizationData) => ({
        url: "/login/refresh/",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: authorizationData,
      }),
    }),
  }),
});

export const {
  useGetVacanciesQuery,
  useGetVacancyByIdQuery,
  usePostApplicantDataMutation,
  usePostEmployerDataMutation,
  usePostVerifyDataMutation,
  usePostResendEmailDataMutation,
  usePostAuthorizationDataMutation,
  usePostAuthorizationRefreshDataMutation,
} = apiSlice;
