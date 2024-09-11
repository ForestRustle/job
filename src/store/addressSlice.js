import { createSlice } from '@reduxjs/toolkit';

const addressSlice = createSlice({
  name: 'addresses',
  initialState: ['Stanford', 'Oxford'],
  reducers: {
    addAddress: (state, action) => {
      state.push(action.payload);
    },
    deleteAddress: (state, action) => {
      state.splice(action.payload, 1);
    },
  },
});

export const { addAddress, deleteAddress } = addressSlice.actions;

export default addressSlice.reducer;
