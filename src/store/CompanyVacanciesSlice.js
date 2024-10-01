import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  allVacancies: [],
  activeVacancies: [],
  archivedVacancies: [],
  modeStep: 'Все вакансии',
};

const CompanyVacanciesSlice = createSlice({
  name: 'companyVacancies',
  initialState,
  reducers: {
    setAllVacancies: (state, action) => {
      state.allVacancies = action.payload;
    },
    setActiveVacancies: (state, action) => {
      state.activeVacancies = action.payload;
    },
    setArchivedVacancies: (state, action) => {
      state.archivedVacancies = action.payload;
    },
    setModeStep: (state, action) => {
      state.modeStep = action.payload;
    },
  },
});

export const { setAllVacancies, setActiveVacancies,  setArchivedVacancies, setModeStep } = CompanyVacanciesSlice.actions;

export default CompanyVacanciesSlice.reducer;
