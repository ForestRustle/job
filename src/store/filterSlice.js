import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  searchPage: {
    position: '',
    job_title: '',
    city: '',
    work_schedule: [],
    experience: {
      experience_from: '',
      experience_to: '',
      no_experience: false,
    },
  },
  filterPage: {
    //для соискателя по мобилке
    salary_from: '', //отличается для работодателя, по сути также зп "от ...",  буду использовать  salary_from, но в параметрах для запроса по резюме нужно будет указать "salary"
    work_format: [],
    //для работодателя по мобилке
    education: '',
    // добавь, если параметров больше
  },
  visibleMobileFilter: false,
};

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    updateFilterState: (state, action) => {
      const { page, key, data } = action.payload;
      if (state[`${page}`][`${key}`] !== undefined) {
        state[`${page}`][`${key}`] = data;
      }
    },
    showMobileFilter: (state) => {
      state.visibleMobileFilter = true;
    },
    closeMobileFilter: (state) => {
      state.visibleMobileFilter = false;
    },
  },
});

export const { updateFilterState, showMobileFilter, closeMobileFilter } =
  filterSlice.actions;

export default filterSlice.reducer;
