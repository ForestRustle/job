import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    languages: [{ language: '', level: '' }],
    courses: [{ institute: '', faculty: '', speciality: '', year: '' }],
    portfolios: [{ link: '', description: '' }],
};

const formDataSlice = createSlice({
    name: 'formData',
    initialState,
    reducers: {
        addLanguage: (state) => {
            state.languages.push({ language: '', level: '' });
        },
        updateLanguage: (state, action) => {
            const { index, key, value } = action.payload;
            state.languages[index][key] = value;
        },
        deleteLanguage: (state, action) => {
            state.languages.splice(action.payload, 1);
        },
        addCourse: (state) => {
            state.courses.push({ institute: '', faculty: '', speciality: '', year: '' });
        },
        updateCourse: (state, action) => {
            const { index, key, value } = action.payload;
            state.courses[index][key] = value;
        },
        deleteCourse: (state, action) => {
            state.courses.splice(action.payload, 1);
        },
        addPortfolio: (state) => {
            state.portfolios.push({ link: '', description: '' });
        },
        updatePortfolio: (state, action) => {
            const { index, key, value } = action.payload;
            state.portfolios[index][key] = value;
        },
        deletePortfolio: (state, action) => {
            state.portfolios.splice(action.payload, 1);
        },
    },
});

export const {
    addLanguage,
    updateLanguage,
    deleteLanguage,
    addCourse,
    updateCourse,
    deleteCourse,
    addPortfolio,
    updatePortfolio,
    deletePortfolio,
} = formDataSlice.actions;

export default formDataSlice.reducer;

