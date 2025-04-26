import { useCookie } from "@/hooks/useCookie";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { path } from "./path";

const ACCESS_TOKEN = useCookie("access_token");

//! get reaction
export const getReaction = createAsyncThunk(
  "reaction/getReaction",
  async (thunkAPI) => {
    try {
      const response = await fetch(`${path}/reaction/`, {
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

//! post reaction
export const postReaction = createAsyncThunk(
  "reaction/postReaction",
  async (thunkAPI) => {
    try {
      const response = await fetch(`${path}reaction/`, {
        method: "POST",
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

//! patch reaction
export const patchReaction = createAsyncThunk(
  "reaction/patchReaction",
  async (id, thunkAPI) => {
    try {
      const response = await fetch(`${path}/reaction/${id}/`, {
        method: "PATCH",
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

      
      return;
    } catch (error) {
      console.error("Get data error:", error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);
//! get reaction by id
export const getReactionById = createAsyncThunk(
  "reaction/getReactionById",
  async (id, thunkAPI) => {
    try {
      const response = await fetch(`${path}/reaction/${id}/`, {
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

// Здесь в целом не нужен слайс, так как ни один из эндпоинтов не возвращает данные, 
// а изменяет только данные на сервере.
const reactionsSlice = createSlice({
  name: "reaction",
  initialState: {
    reaction: [],
  },
  reducers: {
    updateReaction: (state, action) => {
      state.reaction = action.payload;
    },
  },
  extraReducers: (builder) => {
    //! get reaction
    builder.addCase(getReaction.fulfilled, (state, action) => {
      state.responseErrors = [];
      
    });
    builder.addCase(getReaction.rejected, (state, action) => {
      state.responseErrors = [];
      state.responseErrors.push(action.payload);
      
    });
    //! post reaction
    builder.addCase(postReaction.fulfilled, (state, action) => {
      state.responseErrors = [];
      
    });
    builder.addCase(postReaction.rejected, (state, action) => {
      state.responseErrors = [];
      state.responseErrors.push(action.payload);
      
    });
    //! patch reaction
    builder.addCase(patchReaction.fulfilled, (state, action) => {
      state.responseErrors = [];
      
    });
    builder.addCase(patchReaction.rejected, (state, action) => {
      state.responseErrors = [];
      state.responseErrors.push(action.payload);
      
    });
    //! get reaction by id
    builder.addCase(getReactionById.fulfilled, (state, action) => {
      state.responseErrors = [];
      
    });
    builder.addCase(getReactionById.rejected, (state, action) => {
      state.responseErrors = [];
      state.responseErrors.push(action.payload);
      
    });
  },
});

export const { updateReaction } = reactionsSlice.actions;

export default reactionsSlice.reducer;
