import { createSlice, current } from '@reduxjs/toolkit';

const initialState = {
   allChats: [],
   currentChat: {},
   inputValue: '',
   currentChatlist: [],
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
    setInputValue: (state, action) => {
      state.inputValue = action.payload;
    },
    setCurrentChatList: (state, action) => {

    },
  },
});

export const { setAllChats, setCurrentChat, setInputValue, setCurrentChatList } = UserChatsSlice.actions;

export default UserChatsSlice.reducer;
