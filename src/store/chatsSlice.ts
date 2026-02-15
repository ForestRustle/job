import { createSlice, current } from '@reduxjs/toolkit';
import { getChat } from './API/chatsSlice';

const initialState = {
    allChats: [],
    currentChat: {},
    inputValue: '',
    currentChatsList: [],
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
        setCurrentChatsList: (state, action) => {
            state.currentChatsList = action.payload;
        },
    },
    extraReducers: (builder) => {
        // Синхронизация с API слайсом
        builder.addCase(getChat.fulfilled, (state, action) => {
            // Обновляем allChats данными из API
            state.allChats = action.payload;

            // Если есть currentChat, обновляем его данными из API
            if (state.currentChat.id) {
                const updatedChat = action.payload.find((chat) => chat.id === state.currentChat.id);
                if (updatedChat) {
                    state.currentChat = updatedChat;
                }
            }
        });
    },
});

export const { setAllChats, setCurrentChat, setInputValue, setCurrentChatsList } =
    UserChatsSlice.actions;

export default UserChatsSlice.reducer;
