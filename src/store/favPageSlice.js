import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentId: null,
};

const favPageSlice = createSlice({
  name: 'favPageSlice',
  initialState,
  reducers: {
    setCurrentId: (state, action) => {
      state.currentId = action.payload;
    },
  },
});

export const { setCurrentId } = favPageSlice.actions;

export default favPageSlice.reducer;
