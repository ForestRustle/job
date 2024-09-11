import { createSlice } from '@reduxjs/toolkit';


const addressSlice = createSlice({
    name: 'addresses',
    initialState: [],
    reducers: {
        addAddress: (state, action) => {
          state.address = action.payload;
        },
        deleteAddress: (state, action) => {
            state.addresses.splice(action.payload, 1);
        }
    },
});

export const {
   addAddress, deleteAddress
} = addressSlice.actions;

export default addressSlice.reducer;

