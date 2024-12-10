import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  allResumes: [],
  currentResume: {},
  isLoading: true,
  currentId: 28,    //null,
  isRender: false,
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
    setCurrentId: (state, action) => {
      state.currentId = action.payload;
    },
    setIsRender: (state) => {
      state.isRender = !state.isRender;
    },
  },
});

export const { setAllResumes, setCurrentResume, setIsLoading, setCurrentId, setIsRender } = applicantCardSlice.actions;

export default applicantCardSlice.reducer;
