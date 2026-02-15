import { createSlice } from '@reduxjs/toolkit';

const formSlice = createSlice({
    name: 'form',
    initialState: {
        isPublished: false,
        openPublish: false,
        openInfoVacancy: false,
        openInfoVacancyFill: false,
        openWarningModal: false,
    },
    reducers: {
        publishForm: (state) => {
            state.isPublished = true;
        },
        openPublishModal: (state) => {
            state.openPublish = true;
        },
        closePublishModal: (state) => {
            state.openPublish = false;
        },
        openInfoVacancyModal: (state) => {
            state.openInfoVacancy = true;
        },
        closeInfoVacancyModal: (state) => {
            state.openInfoVacancy = false;
        },
        openInfoVacancyFillModal: (state) => {
            state.openInfoVacancyFill = true;
        },
        closeInfoVacancyFillModal: (state) => {
            state.openInfoVacancyFill = false;
        },
        openWarningModal: (state) => {
            state.openWarningModal = true;
        },
        closeWarningModal: (state) => {
            state.openWarningModal = false;
        },
    },
});

export const {
    publishForm,
    openPublishModal,
    closePublishModal,
    openInfoVacancyFillModal,
    closeInfoVacancyFillModal,
    openInfoVacancyModal,
    closeInfoVacancyModal,
    openWarningModal,
    closeWarningModal,
} = formSlice.actions;
export default formSlice.reducer;
