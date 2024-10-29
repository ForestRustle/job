import { createSlice } from '@reduxjs/toolkit';

const initialState = {
   allCards: [],
  currentId: null,
};

const favPageSlice = createSlice({
  name: 'favPageSlice',
  initialState,
  reducers: {
   setAllCards: (state, action) => {
      state.allCards = action.payload;
    },
    setCurrentId: (state, action) => {
      state.currentId = action.payload;
    },
  },
});

export const { setCurrentId, setAllCards } = favPageSlice.actions;

export default favPageSlice.reducer;
