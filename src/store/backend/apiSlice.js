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
  }),
});

export const { useGetVacanciesQuery, useGetVacancyByIdQuery } = apiSlice;
