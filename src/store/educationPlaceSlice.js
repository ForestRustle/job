import { createSlice } from '@reduxjs/toolkit';

export const educationPlaceSlice = createSlice({
  name: 'educationPlace',
  initialState: { institutes: [1], multiply: false },
  reducers: {
    addEducationPlace: (state) => {
      state.institutes = state.institutes.push(state.institutes.length + 1);
      state.institutes.length > 1
        ? (state.multiply = true)
        : (state.multiply = false);
      console.log(state);
      return state;
    },
    deleteWorkPlace: (state, action) => {
      const idToDelete = action.payload;
      if (state.institutes.length > 1) {
        state.institutes = state.institutes.filter(
          (workPlace) => workPlace !== idToDelete
        );
        state.multiply = true;
      } else {
        state.multiply = false;
      }
      console.log(state);
      return state;
    },
  },
});

export const { addEducationPlace, deleteEducationPlace } =
  educationPlaceSlice.actions;

export default educationPlaceSlice.reducer;
