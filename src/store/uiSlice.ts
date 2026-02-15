import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    isAsideVisible: true,
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        setAsideVisible: (state, action) => {
            state.isAsideVisible = action.payload;
        },
        toggleAsideVisible: (state) => {
            state.isAsideVisible = !state.isAsideVisible;
        },
    },
});

export const { setAsideVisible, toggleAsideVisible } = uiSlice.actions;

export default uiSlice.reducer;
