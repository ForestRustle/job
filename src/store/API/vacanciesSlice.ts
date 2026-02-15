import { useCookie } from '@/hooks/useCookie';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { BASE_URL } from './path';
import { validateTokenSecurity } from '@/auth/TokenSecurity';
import { API_ROUTES } from '@/shared/routes/api';

export const getVacanciesListForApplicant = createAsyncThunk(
    'vacancy/getVacancyListForApplicant',
    async (params, thunkAPI) => {
        if (!validateTokenSecurity()) {
            return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
        }

        try {
            let query;
            if (params !== undefined) {
                const searchParams = new URLSearchParams();

                Object.entries(params).forEach(([key, value]) => {
                    if (Array.isArray(value)) {
                        value.forEach((item) => {
                            searchParams.append(key, item);
                        });
                    } else {
                        searchParams.append(key, value);
                    }
                });

                query = searchParams.toString();
            } else {
                query = '';
            }
            // const query = new URLSearchParams(params).toString();
            // console.log('Params get', params);
            // console.log('Params get2', query);
            const response = await fetch(
                `${BASE_URL}${API_ROUTES.VACANCY.APPLICANT_LIST}?${query}`,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        ...(useCookie('access_token')
                            ? { Authorization: `Bearer ${useCookie('access_token')}` }
                            : {}),
                    },
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                const errorObject = JSON.parse(errorText);

                return thunkAPI.rejectWithValue(errorObject);
            }

            const vacancyListForApplicant = await response.json();

            return vacancyListForApplicant;
        } catch (error) {
            console.error('Get data error:', error);
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const getVacancyForApplicant = createAsyncThunk(
    'vacancy/getVacancyForApplicant',
    async (vacancy_id, thunkAPI) => {
        if (!validateTokenSecurity()) {
            return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
        }

        try {
            const response = await fetch(
                `${BASE_URL}${API_ROUTES.VACANCY.APPLICANT_DETAIL(vacancy_id)}`,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        ...(useCookie('access_token')
                            ? { Authorization: `Bearer ${useCookie('access_token')}` }
                            : {}),
                    },
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                const errorObject = JSON.parse(errorText);

                return thunkAPI.rejectWithValue(errorObject);
            }

            const vacancyForApplicant = await response.json();

            setIsLoading(false);
            return vacancyForApplicant;
        } catch (error) {
            console.error('Get data error:', error);
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

export const getVacanciesListForEmployer = createAsyncThunk(
    'vacancy/getVacanciesListForEmployer',
    async (_, thunkAPI) => {
        if (!validateTokenSecurity()) {
            return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
        }

        try {
            const response = await fetch(`${BASE_URL}${API_ROUTES.VACANCY.EMPLOYER_LIST}`, {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${useCookie('access_token')}`,
                },
            });

            if (!response.ok) {
                const errorText = await response.text();
                const errorObject = JSON.parse(errorText);

                return thunkAPI.rejectWithValue(errorObject);
            }

            const vacancyListForEmployer = await response.json();

            return vacancyListForEmployer;
        } catch (error) {
            console.error('Get data error:', error);
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);
export const getVacancyForEmployer = createAsyncThunk(
    'vacancy/getVacancyForEmployer',
    async (id_vacancy, thunkAPI) => {
        if (!validateTokenSecurity()) {
            return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
        }

        try {
            const response = await fetch(
                `${BASE_URL}${API_ROUTES.VACANCY.EMPLOYER_DETAIL(id_vacancy)}`,
                {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${useCookie('access_token')}`,
                    },
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                const errorObject = JSON.parse(errorText);

                return thunkAPI.rejectWithValue(errorObject);
            }

            const vacancyForEmployer = await response.json();

            return vacancyForEmployer;
        } catch (error) {
            console.error('Get data error:', error);
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);
//! post
export const postVacancy = createAsyncThunk('vacancy/postVacancy', async (data, thunkAPI) => {
    if (!validateTokenSecurity()) {
        return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
    }

    try {
        const response = await fetch(`${BASE_URL}${API_ROUTES.VACANCY.EMPLOYER_CREATE}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${useCookie('access_token')}`,
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            const errorText = await response.text();
            const errorObject = JSON.parse(errorText);

            return thunkAPI.rejectWithValue(errorObject);
        }

        const vacancyData = await response.json();

        return vacancyData;
    } catch (error) {
        console.error('Get data error:', error);
        return thunkAPI.rejectWithValue({ message: error.message });
    }
});
export const postVacancyToApplicantFavorite = createAsyncThunk(
    'vacancy/postVacancyToApplicantFavorite',
    async (vacancy_id, thunkAPI) => {
        if (!validateTokenSecurity()) {
            return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
        }

        console.log(vacancy_id, 'post');
        try {
            const response = await fetch(
                `${BASE_URL}${API_ROUTES.VACANCY.ADD_TO_FAVORITES(vacancy_id)}`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${useCookie('access_token')}`,
                    },
                    // body: JSON.stringify(data),
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                const errorObject = JSON.parse(errorText);

                return thunkAPI.rejectWithValue(errorObject);
            }

            const favVacancy = await response.json();

            return favVacancy;
        } catch (error) {
            console.error('Get data error:', error);
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);
//! patch
export const patchVacancy = createAsyncThunk(
    'vacancy/patchVacancy',
    async ({ id, data }, thunkAPI) => {
        if (!validateTokenSecurity()) {
            return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
        }

        const newData = JSON.stringify(data);
        try {
            const response = await fetch(`${BASE_URL}${API_ROUTES.VACANCY.EMPLOYER_UPDATE(id)}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${useCookie('access_token')}`,
                },
                body: newData,
                id,
            });

            if (!response.ok) {
                const errorText = await response.text();
                const errorObject = JSON.parse(errorText);

                return thunkAPI.rejectWithValue(errorObject);
            }

            const vacancyData = await response.json();

            return vacancyData;
        } catch (error) {
            console.error('Get data error:', error);
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);
//! put
export const putVacancy = createAsyncThunk(
    'vacancy/putVacancy',
    async ({ id_vacancy, data }, thunkAPI) => {
        if (!validateTokenSecurity()) {
            return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
        }

        try {
            const response = await fetch(`${BASE_URL}${API_ROUTES.VACANCY.BY_ID(id_vacancy)}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${useCookie('access_token')}`,
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const errorText = await response.text();
                const errorObject = JSON.parse(errorText);

                return thunkAPI.rejectWithValue(errorObject);
            }

            const vacancyData = await response.json();

            return vacancyData;
        } catch (error) {
            console.error('Get data error:', error);
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

//! delete
export const deleteAllVacancies = createAsyncThunk(
    'vacancy/deleteAllVacancies',
    async (_, thunkAPI) => {
        if (!validateTokenSecurity()) {
            return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
        }

        try {
            const response = await fetch(`${BASE_URL}${API_ROUTES.VACANCY.EMPLOYER_DELETE_ALL}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${useCookie('access_token')}`,
                },
            });

            if (!response.ok) {
                const errorText = await response.text();
                const errorObject = JSON.parse(errorText);

                return thunkAPI.rejectWithValue(errorObject);
            }

            return;
        } catch (error) {
            console.error('Get data error:', error);
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

//! delete all archived
export const deleteAllArchivedVacancies = createAsyncThunk(
    'vacancy/deleteAllArchivedVacancies',
    async (_, thunkAPI) => {
        if (!validateTokenSecurity()) {
            return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
        }

        try {
            const response = await fetch(
                `${BASE_URL}${API_ROUTES.VACANCY.EMPLOYER_DELETE_ALL_ARCHIVED}`,
                {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${useCookie('access_token')}`,
                    },
                }
            );
            console.log('Response status:', response.status);

            if (!response.ok) {
                const errorText = await response.text();
                const errorObject = JSON.parse(errorText);
                console.log('Error response:', errorObject);
                return thunkAPI.rejectWithValue(errorObject);
            }

            console.log('All archived vacancies was deleted');
            return;
        } catch (error) {
            console.error('Get data error:', error);
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);
export const deleteVacancy = createAsyncThunk(
    'vacancy/deleteVacancy',
    async (id_vacancy, thunkAPI) => {
        if (!validateTokenSecurity()) {
            return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
        }

        try {
            const response = await fetch(
                `${BASE_URL}${API_ROUTES.VACANCY.EMPLOYER_DETAIL(id_vacancy)}`,
                {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${useCookie('access_token')}`,
                    },
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                const errorObject = JSON.parse(errorText);

                return thunkAPI.rejectWithValue(errorObject);
            }

            return;
        } catch (error) {
            console.error('Get data error:', error);
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);
export const deleteVacancyFromApplicantFavorite = createAsyncThunk(
    'vacancy/deleteVacancyFromApplicantFavorite',
    async (id_vacancy, thunkAPI) => {
        if (!validateTokenSecurity()) {
            return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
        }

        console.log(id_vacancy, 'del');
        try {
            console.log(id_vacancy, 'del');
            const response = await fetch(
                `${BASE_URL}${API_ROUTES.VACANCY.REMOVE_FROM_FAVORITES(id_vacancy)}`,
                {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${useCookie('access_token')}`,
                    },
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                const errorObject = JSON.parse(errorText);

                return thunkAPI.rejectWithValue(errorObject);
            }

            console.log('Vacancy was deleted from fav');
            return response.meta;
        } catch (error) {
            console.error('Get data error:', error);
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

const initialState = {
    vacancy: {
        id: null,
        language: [{ language: null, language_level: null }],
        position: null,
        description: null,
        qualification_requirements: null,
        responsibilities: null,
        work_schedule: [],
        work_format: [],
        address: null,
        city: null,
        conditions: null,
        education_level: null, //integer
        experience_from: null, //integer
        experience_to: null, //integer
        is_active: true,
        is_archieved: false,
        salary_from: null, //integer
        salary_to: null, //integer
        remote_is_available: false,
        no_experience: false,
        created_at: null,
        is_moderated: false,
        is_favorited: false,
        employer: { user: null, company_name: null, logo: null },
    },
    publish: 0,
    vacanciesList: [],
    selectedVacancy: null,
    responseErrors: [],
    isLoading: true,
    formResetVersion: 0,
};

const vacanciesSlice = createSlice({
    name: 'vacancies',
    initialState,
    reducers: {
        cleanForm: (state) => {
            state.vacancy = JSON.parse(JSON.stringify(initialState.vacancy));
            state.formResetVersion += 1;
        },
        updateVacancyKey: (state, action) => {
            const { key, data } = action.payload;
            if (state.vacancy[`${key}`] !== undefined) {
                state.vacancy[`${key}`] = data;
            }
        },
        updateVacancy: (state, action) => {
            const { key, data } = action.payload;
            if (state[`${key}`] !== undefined) {
                state[`${key}`] = data;
            }
        },
        addLanguage(state) {
            state.vacancy.language.push({ language: '', language_level: '' });
        },
        deleteLanguage(state, action) {
            state.vacancy.language.splice(action.payload, 1);
        },
        updateLanguage(state, action) {
            state.vacancy.language[action.payload.index][action.payload.key] = action.payload.value;
        },
        setLanguage(state, action) {
            state.vacancy.language = action.payload;
        },
        setIsLoading(state, action) {
            state.isLoading = action.payload;
        },
        resetVacancy: (state) => {
            return initialState;
        },
        setPublish: (state, action) => {
            state.publish = action.payload;
        },
        setSelectedVacancyStore: (state, action) => {
            state.selectedVacancy = action.payload;
        },
    },
    extraReducers: (builder) => {
        //!get
        builder.addCase(getVacanciesListForApplicant.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(getVacanciesListForApplicant.fulfilled, (state, action) => {
            state.responseErrors = [];
            state.isLoading = false;
            // Фильтруем вакансии: исключаем только те, где ВСЕ ТРИ статуса одновременно false
            state.vacanciesList = action.payload.filter(
                (vacancy) =>
                    !(
                        vacancy.is_active === false &&
                        vacancy.is_archieved === false &&
                        vacancy.is_moderated === false
                    )
            );
        });
        builder.addCase(getVacanciesListForApplicant.rejected, (state, action) => {
            state.responseErrors = [];
            state.responseErrors.push(action.payload);
            state.isLoading = false;
        });
        builder.addCase(getVacancyForApplicant.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(getVacancyForApplicant.fulfilled, (state, action) => {
            state.responseErrors = [];
            state.isLoading = false;
            state.vacancy = action.payload;
        });
        builder.addCase(getVacancyForApplicant.rejected, (state, action) => {
            state.responseErrors = [];
            state.responseErrors.push(action.payload);
            state.isLoading = false;
        });
        builder.addCase(getVacanciesListForEmployer.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(getVacanciesListForEmployer.fulfilled, (state, action) => {
            state.responseErrors = [];
            state.isLoading = false;
            // Фильтруем вакансии: исключаем только те, где ВСЕ ТРИ статуса одновременно false
            state.vacanciesList = action.payload.filter(
                (vacancy) =>
                    !(
                        vacancy.is_active === false &&
                        vacancy.is_archieved === false &&
                        vacancy.is_moderated === false
                    )
            );
        });
        builder.addCase(getVacanciesListForEmployer.rejected, (state, action) => {
            state.responseErrors = [];
            state.responseErrors.push(action.payload);
            state.isLoading = false;
        });
        builder.addCase(getVacancyForEmployer.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(getVacancyForEmployer.fulfilled, (state, action) => {
            state.responseErrors = [];
            state.isLoading = false;
            state.vacancy = action.payload;
        });
        builder.addCase(getVacancyForEmployer.rejected, (state, action) => {
            state.responseErrors = [];
            state.responseErrors.push(action.payload);
            state.isLoading = false;
        });
        //! post
        builder.addCase(postVacancy.fulfilled, (state, action) => {
            state.responseErrors = [];
        });
        builder.addCase(postVacancy.rejected, (state, action) => {
            state.responseErrors = [];
            state.responseErrors.push(action.payload);
        });
        builder.addCase(postVacancyToApplicantFavorite.fulfilled, (state, action) => {
            state.vacanciesList.forEach((item, index) => {
                if (action.meta.arg === item.id) {
                    item.is_favorited = true;
                }
            });
            console.log(action.meta.arg, state.vacancy.id, state.vacancy.is_favorited);
            if (action.meta.arg === state.vacancy.id) {
                state.vacancy.is_favorited = true;
            }
            console.log('Post postVacancyToApplicantFavorite registration data');
        });
        builder.addCase(postVacancyToApplicantFavorite.rejected, (state, action) => {
            console.log('Fetch error to postVacancyToApplicantFavorite', action.payload);
        });
        //!patch
        builder.addCase(patchVacancy.pending, (state, action) => {
            // state.isLoading = true;
        });
        builder.addCase(patchVacancy.fulfilled, (state, action) => {
            state.responseErrors = [];
            state.isLoading = false;
            state.vacancy = action.payload;

            // Обновляем вакансию в списке
            const index = state.vacanciesList.findIndex(
                (vacancy) => vacancy.id === action.payload.id
            );
            if (index !== -1) {
                state.vacanciesList[index] = action.payload;
            }
        });
        builder.addCase(patchVacancy.rejected, (state, action) => {
            state.responseErrors = [];
            state.responseErrors.push(action.payload);
            state.isLoading = false;
        });
        //! put
        builder.addCase(putVacancy.pending, (state, action) => {
            //    state.isLoading = true;
        });
        builder.addCase(putVacancy.fulfilled, (state, action) => {
            state.responseErrors = [];
            state.isLoading = false;
            state.vacancy = action.payload;
        });
        builder.addCase(putVacancy.rejected, (state, action) => {
            state.responseErrors = [];
            state.responseErrors.push(action.payload);
            state.isLoading = false;
        });
        //!Delete
        builder.addCase(deleteAllVacancies.pending, (state, action) => {
            //    state.isLoading = true;
        });
        builder.addCase(deleteAllVacancies.fulfilled, (state, action) => {
            state.responseErrors = [];
            state.isLoading = false;
            state.vacanciesList = action.payload;
        });
        builder.addCase(deleteAllVacancies.rejected, (state, action) => {
            state.responseErrors = [];
            state.responseErrors.push(action.payload);
            state.isLoading = false;
        });

        builder.addCase(deleteAllArchivedVacancies.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(deleteAllArchivedVacancies.fulfilled, (state, action) => {
            state.responseErrors = [];
            state.isLoading = false;

            // Удаляем все архивированные вакансии из списка
            state.vacanciesList = state.vacanciesList.filter((vacancy) => !vacancy.is_archieved);
        });
        builder.addCase(deleteAllArchivedVacancies.rejected, (state, action) => {
            state.responseErrors = [];
            state.responseErrors.push(action.payload);
            state.isLoading = false;
            console.log('Fail to get user data');
        });

        builder.addCase(deleteVacancy.pending, (state, action) => {
            //    state.isLoading = true;
        });
        builder.addCase(deleteVacancy.fulfilled, (state, action) => {
            state.responseErrors = [];
            state.isLoading = false;
            state.vacancy = initialState.vacancy;
            state.selectedVacancy = null;

            // Удаляем вакансию из списка
            const deletedVacancyId = action.meta.arg; // ID удаленной вакансии
            state.vacanciesList = state.vacanciesList.filter(
                (vacancy) => vacancy.id !== deletedVacancyId
            );
        });
        builder.addCase(deleteVacancy.rejected, (state, action) => {
            state.responseErrors = [];
            state.responseErrors.push(action.payload);
            state.isLoading = false;
        });
        builder.addCase(deleteVacancyFromApplicantFavorite.pending, (state, action) => {
            //    state.isLoading = true;
        });
        builder.addCase(deleteVacancyFromApplicantFavorite.fulfilled, (state, action) => {
            state.isLoading = false;
            console.log(action.meta.arg, state.vacancy.id, state.vacancy.is_favorited);
            if (action.meta.arg === state.vacancy.id) {
                state.vacancy.is_favorited = false;
            }
            state.vacanciesList.forEach((item, index) => {
                if (action.meta.arg === item.id) {
                    item.is_favorited = false;
                }
            });
        });
        builder.addCase(deleteVacancyFromApplicantFavorite.rejected, (state, action) => {
            state.isLoading = false;
        });
    },
});

export const {
    updateVacancy,
    updateVacancyKey,
    addLanguage,
    setLanguage,
    updateLanguage,
    deleteLanguage,
    setIsLoading,
    cleanForm,
    resetVacancy,
    setPublish,
    setSelectedVacancyStore,
} = vacanciesSlice.actions;

export default vacanciesSlice.reducer;
