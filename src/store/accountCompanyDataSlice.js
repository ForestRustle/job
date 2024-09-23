import { createSlice } from '@reduxjs/toolkit';

// Начальное состояние с данными для всех страниц
const initialState = {
  page0: {
    companyName: '',
    taxNumber: '',
    address: '',
    website: '',
    email: '',
    phone: '',
  },
  page1: {
    vacancies: [],
  },
  page2: {
    notifications: true,
  },
  page3: {
    password: '',
  },
  page4: {
    message: '',
    file: '',
  },
};

const accountApplicantData = createSlice({
  name: 'accountApplicantData',
  initialState,
  reducers: {
    updatePage: (state, action) => {
      const { pageIndex, data } = action.payload;
      if (state[`page${pageIndex}`] !== undefined) {
        state[`page${pageIndex}`] = data;
      }
    },
  },
});

export const { updatePage } = accountApplicantData.actions;

export default accountApplicantData.reducer;
