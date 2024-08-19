import { createSlice } from '@reduxjs/toolkit';

export const modeSlice = createSlice({
    name: 'mode',
    initialState: true,
    reducers: {
        toggleMode: (state) => {
            return !state;
        },
    },
});

export const { toggleMode } = modeSlice.actions;

export default modeSlice.reducer;
