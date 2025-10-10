import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  filterParams: {
   
    profession: '',
    city: '',
    
    schedule: [],
    experience: {
      experience_from: '',
      experience_to: '',
      no_experience: false,
    },
    // - под salary для резюме
    salary_from: '',
    work_format: [],
    education: [],
  },
 

  visibleMobileFilter: false,
  isSearchDisabled: false,
};

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
 
    updateFilterState: (state, action) => {
      const { page, key, data } = action.payload;
      const keys = key.split('.');
      let current = state[page];
      
      for (let i = 0; i < keys.length - 1; i++) {
        if (current[keys[i]] === undefined) return;
        current = current[keys[i]];
      }
      
      if (current[keys[keys.length - 1]] !== undefined) {
        current[keys[keys.length - 1]] = data;
      }
    },

    updateFilterExperienceState: (state, action) => {
      const { key, data } = action.payload;
      if (state.filterParams.experience[`${key}`] !== undefined) {
        state.filterParams.experience[`${key}`] = data;
      }
    },
    updateFilterExperienceState: (state, action) => {
      const { key, data } = action.payload;
      if (state.filterParams.experience[`${key}`] !== undefined) {
        state.filterParams.experience[`${key}`] = data;
      }
    },
    showMobileFilter: (state) => {
      state.visibleMobileFilter = true;
    },
    closeMobileFilter: (state) => {
      state.visibleMobileFilter = false;
    },
    setSearchDisabled: (state, action) => {
      state.isSearchDisabled = Boolean(action.payload);
    },
    resetFilterState: () => initialState,
    
    commitFilter: (state, action) => {
      const { formData, forVacancy } = action.payload;
      
      // Обновляем общие поля
      state.filterParams.profession = formData.profession;
      state.filterParams.city = formData.region;
      
      if (forVacancy) {
        // Для вакансий обновляем schedule
        state.filterParams.schedule = formData.schedule;
      } else {
        // Для резюме обновляем experience
        state.filterParams.experience.experience_from = formData.experience.experience_from;
        state.filterParams.experience.experience_to = formData.experience.experience_to;
        state.filterParams.experience.no_experience = formData.experience.no_experience;
      }
    },
  },
});

export const {
  updateFilterState,
  showMobileFilter,
  closeMobileFilter,
  updateFilterExperienceState,
  setSearchDisabled,
  resetFilterState,
  commitFilter,
} = filterSlice.actions;

export default filterSlice.reducer;
