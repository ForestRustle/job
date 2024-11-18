import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  allResumes: [],
  currentResume: {},
  isLoading: true,
};

const applicantCardSlice = createSlice({
  name: 'resumeCard',
  initialState,
  reducers: {
    setAllResumes: (state, action) => {
      state.allResumes = action.payload;
    },
    setCurrentResume: (state, action) => {
      state.currentResume = action.payload;
    },
    setIsLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setAllResumes, setCurrentResume, setIsLoading } = applicantCardSlice.actions;

export default applicantCardSlice.reducer;
