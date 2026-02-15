import { createSlice } from '@reduxjs/toolkit';

export const pageSlice = createSlice({
    name: 'page',
    initialState: 0,
    reducers: {
        turnPageBack: (state) => {
            return state === 0 ? state : state - 1;
        },
        turnPageNext: (state) => {
            return state + 1;
        },
        setFirstPageForm: (state) => {
            return (state = 0);
        },
        setPage: (state, action) => {
            state = action.payload;
            return action.payload;
        },
    },
});

export const { turnPageBack, turnPageNext, setFirstPageForm, setPage } = pageSlice.actions;

export default pageSlice.reducer;
