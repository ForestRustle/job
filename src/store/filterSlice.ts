import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { buildFilterParamsFromRedux } from '@/utils/filterParamsUtils';
import { getVacanciesListForApplicant } from './API/vacanciesSlice';
import { getResumeList } from './API/resumeSlice';
import { selectedOptions } from '@/utils/sorterUtils';
import { formatOptions, scheduleOptions, educationOptions } from '@/constants/sorterConstants';

const initialState = {
    filterParams: {
        profession: '',
        city: '',

        schedule: [],
        experience: {
            experience_from: '',
            experience_to: '',
            no_experience: false,
        },
        // - под salary для резюме
        salary_from: '',
        work_format: [],
        education: [],
    },

    visibleMobileFilter: false,
    isSearchDisabled: false,
};

const filterSlice = createSlice({
    name: 'filter',
    initialState,
    reducers: {
        updateFilterState: (state, action) => {
            const { page, key, data } = action.payload;
            const keys = key.split('.');
            let current = state[page];

            for (let i = 0; i < keys.length - 1; i++) {
                if (current[keys[i]] === undefined) return;
                current = current[keys[i]];
            }

            if (current[keys[keys.length - 1]] !== undefined) {
                current[keys[keys.length - 1]] = data;
            }
        },

        updateFilterExperienceState: (state, action) => {
            const { key, data } = action.payload;
            if (state.filterParams.experience[`${key}`] !== undefined) {
                state.filterParams.experience[`${key}`] = data;
            }
        },
        updateFilterExperienceState: (state, action) => {
            const { key, data } = action.payload;
            if (state.filterParams.experience[`${key}`] !== undefined) {
                state.filterParams.experience[`${key}`] = data;
            }
        },
        showMobileFilter: (state) => {
            state.visibleMobileFilter = true;
        },
        closeMobileFilter: (state) => {
            state.visibleMobileFilter = false;
        },
        setSearchDisabled: (state, action) => {
            state.isSearchDisabled = Boolean(action.payload);
        },

        resetFilterState: () => initialState,
        clearFilterData: (state) => {
            // Очищаем только данные фильтра, но сохраняем настройки UI
            state.filterParams = {
                profession: '',
                city: '',
                schedule: [],
                experience: {
                    experience_from: '',
                    experience_to: '',
                    no_experience: false,
                },
                salary_from: '',
                work_format: [],
                education: [],
            };
        },

        commitFilter: (state, action) => {
            const { formData, forVacancy } = action.payload;

            // Обновляем общие поля
            state.filterParams.profession = formData.profession;
            state.filterParams.city = formData.city;

            if (forVacancy) {
                // Для вакансий обновляем schedule
                state.filterParams.schedule = formData.schedule;
            } else {
                // Для резюме обновляем experience
                state.filterParams.experience.experience_from = formData.experience.experience_from;
                state.filterParams.experience.experience_to = formData.experience.experience_to;
                state.filterParams.experience.no_experience = formData.experience.no_experience;
            }
        },

        commitSorter: (state, action) => {
            const { formData, forVacancy } = action.payload;
            state.filterParams.salary_from = formData.salary_from;

            // Преобразуем текстовые значения в ID

            state.filterParams.work_format =
                formData.format?.length > 0 ? selectedOptions(formatOptions, formData.format) : [];

            if (forVacancy) {
                state.filterParams.experience.experience_from = formData.experienceFrom;
                state.filterParams.experience.experience_to = formData.experienceTo;
                state.filterParams.experience.no_experience = formData.noExperience;
            } else {
                state.filterParams.schedule =
                    formData.schedule?.length > 0
                        ? selectedOptions(scheduleOptions, formData.schedule)
                        : [];
                state.filterParams.education =
                    formData.education?.length > 0
                        ? selectedOptions(educationOptions, formData.education)
                        : [];
            }
        },
    },
});

export const {
    updateFilterState,
    showMobileFilter,
    closeMobileFilter,
    updateFilterExperienceState,
    setSearchDisabled,
    resetFilterState,
    clearFilterData,
    commitFilter,
    commitSorter,
} = filterSlice.actions;

// Thunk для применения фильтров с получением актуального состояния
export const applyFiltersAndSearch = createAsyncThunk(
    'filter/applyFiltersAndSearch',
    async (
        { forVacancy, router, linkHrefVacanciesFilter, linkHrefResumesFilter },
        { dispatch, getState }
    ) => {
        // Получаем актуальное состояние из store
        const state = getState();
        const filterData = state.filter.filterParams;
        // Формируем параметры из актуального состояния
        const params = buildFilterParamsFromRedux(filterData, forVacancy);

        // Выполняем поиск в зависимости от типа страницы
        if (forVacancy) {
            await dispatch(getVacanciesListForApplicant(params));
            router.push(linkHrefVacanciesFilter);
        } else {
            await dispatch(getResumeList(params));
            router.push(linkHrefResumesFilter);
        }

        return params;
    }
);

export default filterSlice.reducer;
