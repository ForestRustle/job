import { useCookie } from "@/hooks/useCookie";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { path } from "./path";

const ACCESS_TOKEN = useCookie("access_token");

// ! get chat
export const getChat = createAsyncThunk("chat/getChat", async (thunkAPI) => {
  try {
    const response = await fetch(`${path}/chat/chat/`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${useCookie("access_token")}`,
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
    console.error("Get data error:", error);
    return thunkAPI.rejectWithValue({ message: error.message });
  }
});

//! post message
export const postChatMessage = createAsyncThunk(
  "resume/postChatMessage",
  async (data, thunkAPI) => {
    //   data: {
    //       chat:	null,
    //       receiver*: '',
    //       text:	'',
    //       }
    try {
      const response = await fetch(`${path}/chat/message/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${useCookie("access_token")}`,
        },
        body: JSON.stringify(data),
      });
      

      if (!response.ok) {
        const errorText = await response.text();
        const errorObject = JSON.parse(errorText);
        
        return thunkAPI.rejectWithValue(errorObject);
      }

      const responseJson = await response.json();
      
      return responseJson;
    } catch (error) {
      console.error("Get data error:", error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

// ! delete message
export const deleteChatMessage = createAsyncThunk(
  "chat/deleteChatMessage",
  async (chat_id, message_id, thunkAPI) => {
    try {
      const response = await fetch(
        `${path}/chat/${chat_id}/message/${message_id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${useCookie("access_token")}`,
          },
        }
      );
      

      if (!response.ok) {
        const errorText = await response.text();
        const errorObject = JSON.parse(errorText);
        
        return thunkAPI.rejectWithValue(errorObject);
      }

      
      return;
    } catch (error) {
      console.error("Get data error:", error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);
//! get messages
export const getChatMessages = createAsyncThunk(
  "chat/getChatMessages",
  async (chat_id, thunkAPI) => {
    try {
      const response = await fetch(`${path}/chat/${chat_id}/messages/`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${useCookie("access_token")}`,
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
      console.error("Get data error:", error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

const chatsAndMessagesSlice = createSlice({
  name: "chatsAndMessages",
  initialState: {
    chat: [],
    chatMessages: [],
  },
  reducers: {
    updateChat: (state, action) => {
      state.chat = action.payload;
    },
    updateChatMessages: (state, action) => {
      state.chatMessages = action.payload;
    },
  },
  extraReducers: (builder) => {
    //! get chat
    builder.addCase(getChat.fulfilled, (state, action) => {
      state.responseErrors = [];
      
    });
    builder.addCase(getChat.rejected, (state, action) => {
      state.responseErrors = [];
      state.responseErrors.push(action.payload);
      
    });
    //! post Chat Message
    builder.addCase(postChatMessage.fulfilled, (state, action) => {
      state.responseErrors = [];
      
    });
    builder.addCase(postChatMessage.rejected, (state, action) => {
      state.responseErrors = [];
      state.responseErrors.push(action.payload);
      
    });
    //! delete Chat Message
    builder.addCase(deleteChatMessage.fulfilled, (state, action) => {
      state.responseErrors = [];
      
    });
    builder.addCase(deleteChatMessage.rejected, (state, action) => {
      state.responseErrors = [];
      state.responseErrors.push(action.payload);
      
    });
    //! get Chat Messages
    builder.addCase(getChatMessages.fulfilled, (state, action) => {
      state.responseErrors = [];
      
    });
    builder.addCase(getChatMessages.rejected, (state, action) => {
      state.responseErrors = [];
      state.responseErrors.push(action.payload);
      
    });
  },
});

export const { updateChat, updateChatMessages } = chatsAndMessagesSlice.actions;

export default chatsAndMessagesSlice.reducer;
