import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  allChats: [],

};

const UserChatsSlice = createSlice({
  name: 'userChats',
  initialState,
  reducers: {
    setAllChats: (state, action) => {
      state.allChats = action.payload;
    },
  },
});

export const { setAllChats } = UserChatsSlice.actions;

export default UserChatsSlice.reducer;
