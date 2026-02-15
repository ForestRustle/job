import { useCookie } from '@/hooks/useCookie';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { BASE_URL } from './path';
import { validateTokenSecurity } from '@/auth/TokenSecurity';
import { API_ROUTES } from '@/shared/routes/api';

const ACCESS_TOKEN = useCookie('access_token');

// ! get chat
export const getChat = createAsyncThunk('chat/getChat', async (thunkAPI) => {
    if (!validateTokenSecurity()) {
        return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
    }
    try {
        const response = await fetch(`${BASE_URL}${API_ROUTES.CHAT.LIST}`, {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${useCookie('access_token')}`,
            },
        });

        if (!response.ok) {
            const errorText = await response.text();
            const errorObject = JSON.parse(errorText);

            return thunkAPI.rejectWithValue(errorObject);
        }

        const responseJson = await response.json();
        return responseJson;
    } catch (error) {
        console.error('Get data error:', error);
        return thunkAPI.rejectWithValue({ message: error.message });
    }
});

//! post message
export const postChatMessage = createAsyncThunk(
    'resume/postChatMessage',
    async ({ data, formData, isFormData }, thunkAPI) => {
        if (!validateTokenSecurity()) {
            return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
        }
        // console.log('chat', formData.get('chat'));
        //   data: {
        //       chat:	null,
        //       receiver*: '',
        //       text:	'',
        //       }
        try {
            const response = await fetch(`${BASE_URL}${API_ROUTES.CHAT.MESSAGE}`, {
                method: 'POST',
                headers: isFormData
                    ? {
                          Authorization: `Bearer ${useCookie('access_token')}`,
                      }
                    : {
                          'Content-Type': 'application/json',
                          Authorization: `Bearer ${useCookie('access_token')}`,
                      },
                body: isFormData ? formData : JSON.stringify(data),
            });

            if (!response.ok) {
                const errorText = await response.text();
                const errorObject = JSON.parse(errorText);

                return thunkAPI.rejectWithValue(errorObject);
            }

            const responseJson = await response.json();

            return responseJson;
        } catch (error) {
            console.error('Get data error:', error);
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);
//! patch message
export const patchChatMessage = createAsyncThunk(
    'resume/patchChatMessage',
    async ({ data, chat_id, message_id }, thunkAPI) => {
        if (!validateTokenSecurity()) {
            return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
        }
        try {
            const response = await fetch(
                `${BASE_URL}${API_ROUTES.CHAT.MESSAGE_BY_CHAT_AND_ID(chat_id, message_id)}`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${useCookie('access_token')}`,
                    },
                    body: JSON.stringify(data),
                }
            );
            console.log('Response status:', response.status);

            if (!response.ok) {
                const errorText = await response.text();
                const errorObject = JSON.parse(errorText);
                console.log('Error response:', errorObject);
                return thunkAPI.rejectWithValue(errorObject);
            }

            const responseJson = await response.json();
            console.log(response, responseJson);
            return responseJson;
        } catch (error) {
            console.error('Get data error:', error);
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

// ! delete message
export const deleteChatMessage = createAsyncThunk(
    'chat/deleteChatMessage',
    async (chat_id, message_id, thunkAPI) => {
        if (!validateTokenSecurity()) {
            return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
        }
        try {
            const response = await fetch(
                `${BASE_URL}${API_ROUTES.CHAT.MESSAGE_BY_CHAT_AND_ID_NO_SLASH(chat_id, message_id)}`,
                {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${useCookie('access_token')}`,
                    },
                }
            );
            console.log('Response status:', response.status);

            if (!response.ok) {
                const errorText = await response.text();
                const errorObject = JSON.parse(errorText);
                console.log('Error response:', errorObject);
                return thunkAPI.rejectWithValue(errorObject);
            }

            console.log('Chat Message was deleted');
            return;
        } catch (error) {
            console.error('Get data error:', error);
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);
//! get messages
export const getChatMessages = createAsyncThunk(
    'chat/getChatMessages',
    async (chat_id, thunkAPI) => {
        if (!validateTokenSecurity()) {
            return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
        }
        try {
            const response = await fetch(`${BASE_URL}${API_ROUTES.CHAT.MESSAGES(chat_id)}`, {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${useCookie('access_token')}`,
                },
            });
            console.log('Response status:', response.status);

            if (!response.ok) {
                const errorText = await response.text();
                const errorObject = JSON.parse(errorText);
                console.log('Error response:', errorObject);
                return thunkAPI.rejectWithValue(errorObject);
            }

            const responseJson = await response.json();
            console.log(response, 'get chat', responseJson);
            return responseJson;
        } catch (error) {
            console.error('Get data error:', error);
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

// ! Запрос на получение всех сообщений чата по id, НЕсохраняющий данные в стор
export const getAllMessagesFromChat = createAsyncThunk(
    'chat/getAllMessagesFromChat ',
    async (chat_id, thunkAPI) => {
        if (!validateTokenSecurity()) {
            return alert('Возникла ошибка связи с сервером! Перезайдите в систему!');
        }
        try {
            const response = await fetch(`${BASE_URL}${API_ROUTES.CHAT.MESSAGES(chat_id)}`, {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${useCookie('access_token')}`,
                },
            });
            console.log('Response status:', response.status);

            if (!response.ok) {
                const errorText = await response.text();
                const errorObject = JSON.parse(errorText);
                console.log('Error response:', errorObject);
                return thunkAPI.rejectWithValue(errorObject);
            }

            const responseJson = await response.json();
            console.log(response, 'get all chat', responseJson);
            return responseJson;
        } catch (error) {
            console.error('Get data error:', error);
            return thunkAPI.rejectWithValue({ message: error.message });
        }
    }
);

const chatsAndMessagesSlice = createSlice({
    name: 'chatsAndMessages',
    initialState: {
        chats: [],
        chatMessages: [],
        isLoading: true,
    },
    reducers: {
        updateChat: (state, action) => {
            state.chats = action.payload;
        },
        updateChatMessages: (state, action) => {
            state.chatMessages = action.payload;
        },
    },
    extraReducers: (builder) => {
        //! get chat
        builder.addCase(getChat.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(getChat.fulfilled, (state, action) => {
            state.responseErrors = [];
            state.chats = action.payload;
            state.isLoading = false;
            console.log('Get Chat');
        });
        builder.addCase(getChat.rejected, (state, action) => {
            state.responseErrors = [];
            state.responseErrors.push(action.payload);
            state.isLoading = false;
            console.log('Fetch error to getChat', action.payload);
        });
        //! post Chat Message
        builder.addCase(postChatMessage.fulfilled, (state, action) => {
            state.responseErrors = [];
            console.log('Post Chat Message');
        });
        builder.addCase(postChatMessage.rejected, (state, action) => {
            state.responseErrors = [];
            state.responseErrors.push(action.payload);
            console.log('Fetch error to post Chat Message', action.payload);
        });
        //! patch Chat Message
        builder.addCase(patchChatMessage.fulfilled, (state, action) => {
            state.responseErrors = [];
            console.log('Patch Chat Message');
        });
        builder.addCase(patchChatMessage.rejected, (state, action) => {
            state.responseErrors = [];
            state.responseErrors.push(action.payload);
            console.log('Fetch error to patch Chat Message', action.payload);
        });
        //! delete Chat Message
        // builder.addCase(deleteChatMessage.pending, (state, action) => {
        //   state.isLoading = true;
        // });
        builder.addCase(deleteChatMessage.fulfilled, (state, action) => {
            state.responseErrors = [];
            console.log('delete Chat Message');
        });
        builder.addCase(deleteChatMessage.rejected, (state, action) => {
            state.responseErrors = [];
            state.responseErrors.push(action.payload);
            console.log('Fetch error to delete Chat Message', action.payload);
        });
        //! get Chat Messages
        builder.addCase(getChatMessages.pending, (state, action) => {
            state.isLoading = true;
        });
        builder.addCase(getChatMessages.fulfilled, (state, action) => {
            state.responseErrors = [];
            state.chatMessages = action.payload;
            state.isLoading = false;
            console.log('Get Chat Messages');
        });
        builder.addCase(getChatMessages.rejected, (state, action) => {
            state.responseErrors = [];
            state.responseErrors.push(action.payload);
            state.isLoading = false;
            console.log('Fetch error to get Chat Messages', action.payload);
        });
    },
});

export const { updateChat, updateChatMessages } = chatsAndMessagesSlice.actions;

export default chatsAndMessagesSlice.reducer;
