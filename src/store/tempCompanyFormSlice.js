import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    company_name: "",
	legal_address: "",
	url: "",
	description: "",	
};

const tempCompanyFormSlice = createSlice({
    name:"tempCompanyForm",
    initialState,
    reducers:{
        saveCompanyTempForm: (state, action) => {
            Object.assign(state, action.payload);
        },
        clearCompanyTempForm: () => initialState,
    }
});

export const { saveCompanyTempForm,clearCompanyTempForm } = tempCompanyFormSlice.actions;

export default tempCompanyFormSlice.reducer;