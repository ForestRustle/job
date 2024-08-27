import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    languages: [
        {
            language: '',
            level: '',
        },
    ],
    courses: [
        {
            institute: '',
            faculty: '',
            speciality: '',
            year: '',
            certificate: '',
        },
    ],
    portfolios: [
        {
            link: '',
            description: '',
        },
    ],
};

const formDataSlice = createSlice({
    name: 'formData',
    initialState,
    reducers: {
        // Языки
        addLanguage: (state) => {
            state.languages.push({
                language: '',
                level: '',
            });
        },
        deleteLanguage: (state, action) => {
            state.languages.splice(action.payload, 1);
        },
        updateLanguage: (state, action) => {
            const { index, field, value } = action.payload;
            state.languages[index][field] = value;
        },

        // Курсы
        addCourse: (state) => {
            state.courses.push({
                institute: '',
                faculty: '',
                speciality: '',
                year: '',
                certificate: '',
            });
        },
        deleteCourse: (state, action) => {
            state.courses.splice(action.payload, 1);
        },
        updateCourse: (state, action) => {
            const { index, field, value } = action.payload;
            state.courses[index][field] = value;
        },

        // Портфолио
        addPortfolio: (state) => {
            state.portfolios.push({
                link: '',
                description: '',
            });
        },
        deletePortfolio: (state, action) => {
            state.portfolios.splice(action.payload, 1);
        },
        updatePortfolio: (state, action) => {
            const { index, field, value } = action.payload;
            state.portfolios[index][field] = value;
        },
    },
});

export const {
    addLanguage,
    deleteLanguage,
    updateLanguage,
    addCourse,
    deleteCourse,
    updateCourse,
    addPortfolio,
    deletePortfolio,
    updatePortfolio,
} = formDataSlice.actions;

export default formDataSlice.reducer;
