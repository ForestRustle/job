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
  },
});

export const {
  updateFilterState,
  showMobileFilter,
  closeMobileFilter,
  updateFilterExperienceState,
  setSearchDisabled,
  resetFilterState,
} = filterSlice.actions;

export default filterSlice.reducer;
