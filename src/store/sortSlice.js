import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    vacancies: [],
    resumes: [],
    sortCriteria: "date",
};

const sortSlice = createSlice({
    name: "sort",
    initialState,
    reducers: {
        updateSortCriteria: (state, action) => {  
            state.sortCriteria = action.payload;
        },
        setSortedVacancies: (state, action) => {
            state.vacancies = action.payload;
        },
        setSortedResumes: (state, action) => {
            state.resumes = action.payload;
        },

        
    },
});

export const { updateSortCriteria, setSortedVacancies, setSortedResumes} = sortSlice.actions;
export default sortSlice.reducer;

