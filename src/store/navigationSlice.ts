import {
    linkHrefAccountVacancy,
    linkHrefApplicantChat,
    linkHrefApplicantFav,
    linkHrefCreateVacancy,
    linkHrefVacancies,
    linkHrefVacanciesFilter,
} from '@/Links';
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    backPage: {
        link: '/',
        title: '',
        currentPageTitle: '',
    },
    backToChat: {
        link: linkHrefApplicantChat,
        title: 'Чат и отклики',
        currentPageTitle: 'О компании/Вакансии компании',
    },
    backToSearch: {
        link: linkHrefVacancies,
        title: 'Поиск вакансий',
        currentPageTitle: 'О компании/Вакансии компании',
    },
    backToFilter: {
        link: linkHrefVacanciesFilter,
        title: 'Фильтр вакансий',
        currentPageTitle: 'О компании/Вакансии компании',
    },
};

const navigationSlice = createSlice({
    name: 'navigation',
    initialState,
    reducers: {
        updateNavToBackPage: (state, action) => {
            const { key, data } = action.payload;
            if (state[`${key}`] !== undefined) {
                state[`${key}`] = data;
            }
        },
        backPageSearchVacancy: (state, action) => {
            state.backPage = {
                link: linkHrefVacancies,
                title: 'Поиск вакансий',
                currentPageTitle: 'О компании/Вакансии компании',
            };
        },
        backPageFilterVacancy: (state, action) => {
            state.backPage = {
                link: linkHrefVacanciesFilter,
                title: 'Фильтр вакансий',
                currentPageTitle: 'О компании/Вакансии компании',
            };
        },
        backPageApplicantChat: (state, action) => {
            state.backPage = {
                link: linkHrefApplicantChat,
                title: 'Чат и отклики',
                currentPageTitle: 'О компании/Вакансии компании',
            };
        },
        backPageEmployerAccountVacancy: (state, action) => {
            state.backPage = {
                link: linkHrefAccountVacancy,
                title: 'Аккаунт/Вакансии компании/Вакансия',
                currentPageTitle: 'О компании/Вакансии компании',
            };
        },
        backPageFavoritesVacancy: (state, action) => {
            state.backPage = {
                link: linkHrefApplicantFav,
                title: 'Избранное',
                currentPageTitle: 'О компании/Вакансии компании',
            };
        },
    },
});

export const {
    updateNavToBackPage,
    backPageApplicantChat,
    backPageFilterVacancy,
    backPageSearchVacancy,
    backPageEmployerAccountVacancy,
    backPageFavoritesVacancy,
} = navigationSlice.actions;

export default navigationSlice.reducer;
