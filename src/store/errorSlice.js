import { createSlice } from '@reduxjs/toolkit';

export const errorSlice = createSlice({
  name: 'error',
  initialState: { isError: false, errorText: '' },
  reducers: {
    addError: (state) => {
      state.isError = true;
    },
    removeError: (state) => {
      state.isError = false;
    },
    setErrorText: (state, action) => {
      state.errorText = action.payload;
    },
    setErrorBg: (state, action) => {
      state.errorText = action.payload;
    },
  },
});

export const { addError, removeError, setErrorText } = errorSlice.actions;

export default errorSlice.reducer;
