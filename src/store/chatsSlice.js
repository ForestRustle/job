import { createSlice, current } from '@reduxjs/toolkit';

const initialState = {
   allChats: [],
   currentChat: {},
};

const UserChatsSlice = createSlice({
  name: 'userChats',
  initialState,
  reducers: {
    setAllChats: (state, action) => {
      state.allChats = action.payload;
    },
    setCurrentChat: (state, action) => {
      state.currentChat = action.payload;
    },
  },
});

export const { setAllChats, setCurrentChat } = UserChatsSlice.actions;

export default UserChatsSlice.reducer;
