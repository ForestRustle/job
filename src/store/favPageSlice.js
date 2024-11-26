import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  allCards: [],
  currentId: null,
  currentIndex: 0,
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
    setCurrentIndex: (state, action) => {
      state.currentIndex = action.payload;
    },
  },
});

export const { setCurrentId, setAllCards, setCurrentIndex} = favPageSlice.actions;

export default favPageSlice.reducer;
