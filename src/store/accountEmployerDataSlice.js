import { createSlice } from '@reduxjs/toolkit';

// Начальное состояние с данными для всех страниц
const initialState = {
  page0: {
    EmployerName: '',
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

const accountEmployerData = createSlice({
  name: 'accountEmployerData',
  initialState,
  reducers: {
    updatePageEmployer: (state, action) => {
      const { pageIndex, data } = action.payload;
      if (state[`page${pageIndex}`] !== undefined) {
        state[`page${pageIndex}`] = data;
      }
    },
  },
});

export const { updatePage, updatePageEmployer } = accountEmployerData.actions;

export default accountEmployerData.reducer;
