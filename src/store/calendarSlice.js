import { createSlice } from '@reduxjs/toolkit';

export const calendarSlice = createSlice({
  name: 'calendar',
  initialState: false,
  reducers: {
    toggleCalendar: (state) => {
      return !state;
    },
  },
});

export const { toggleCalendar } = calendarSlice.actions;

export default calendarSlice.reducer;
