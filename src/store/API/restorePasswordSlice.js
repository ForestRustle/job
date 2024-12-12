import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { path } from "./path";

export const postRestorePasswordInitiate = createAsyncThunk(
  "restorePassword/postRestorePasswordInitiate",
  async (user, thunkAPI) => {
    try {
      const response = await fetch(`${path}/restore-password/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: user.email }),
      });

      if (!response.ok) {
        let errorText = await response.text();
        try {
          const errorObject = JSON.parse(errorText);
          return thunkAPI.rejectWithValue(errorObject);
        } catch (e) {
          return thunkAPI.rejectWithValue({ message: errorText });
        }
      }

      const responseData = await response.json();
      return responseData;
    } catch (error) {
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

export const postRestorePasswordConfirm = createAsyncThunk(
  "restorePassword/postRestorePasswordConfirm",
  async (user, thunkAPI) => {
    try {
      if (!user || !user.email || !user.otp) {
        return thunkAPI.rejectWithValue({
          message: "Email and OTP are required",
        });
      }
      const response = await fetch(`${path}/restore-password/confirm/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: user.email,
          otp: user.otp,
        }),
      });

      if (!response.ok) {
        let errorText = await response.text();
        try {
          const errorObject = JSON.parse(errorText);
          return thunkAPI.rejectWithValue(errorObject);
        } catch (e) {
          return thunkAPI.rejectWithValue({ message: errorText });
        }
      }
      return await response.json();
    } catch (error) {
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

export const postRestorePasswordComplete = createAsyncThunk(
  "restorePassword/postRestorePasswordComplete",
  async (user, thunkAPI) => {
    try {
      const response = await fetch(`${path}/restore-password/complete/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: user.email,
          new_password: user.new_password,
        }),
      });

      if (!response.ok) {
        let errorText = await response.text();
        try {
          const errorObject = JSON.parse(errorText);
          return thunkAPI.rejectWithValue(errorObject);
        } catch (e) {
          return thunkAPI.rejectWithValue({ message: errorText });
        }
      }
      return await response.json();
    } catch (error) {
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

export const postRestorePasswordResendCode = createAsyncThunk(
  "restorePassword/postRestorePasswordResendCode",
  async (user, thunkAPI) => {
    try {
      const response = await fetch(`${path}/restore-password/resend-code/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: user.email }),
      });

      if (!response.ok) {
        let errorText = await response.text();
        try {
          const errorObject = JSON.parse(errorText);
          return thunkAPI.rejectWithValue(errorObject);
        } catch (e) {
          return thunkAPI.rejectWithValue({ message: errorText });
        }
      }
      return await response.json();
    } catch (error) {
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

const restorePasswordSlice = createSlice({
  name: "restorePassword",
  initialState: {
    restorePasswordData: {
      user: {
        email: null,
      },
      otp: null,
      new_password: null,
      email_logs: [],
      otp_codes: [],
    },
    responseErrors: [],
    isLoading: false,
    status: null,
  },
  reducers: {
    updateRestorePasswordData: (state, action) => {
      const { nameKey, data } = action.payload;
      if (nameKey === "email" && state.restorePasswordData.user) {
        state.restorePasswordData.user.email = data;
      } else if (state.restorePasswordData[`${nameKey}`] !== undefined) {
        state.restorePasswordData[`${nameKey}`] = data;
      }
    },
    resetRestorePasswordState: (state) => {
      state.restorePasswordData = {
        user: {
          email: null,
        },
        otp: null,
        new_password: null,
        email_logs: [],
        otp_codes: [],
      };
      state.responseErrors = [];
      state.status = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(postRestorePasswordInitiate.pending, (state) => {
        state.isLoading = true;
        state.responseErrors = [];
      })
      .addCase(postRestorePasswordInitiate.fulfilled, (state, action) => {
        state.isLoading = false;
        state.responseErrors = [];
        state.status = "initiated";
        if (action.payload.user && action.payload.user.email) {
          state.restorePasswordData.user.email = action.payload.user.email;
        }
        if (action.payload.email_logs) {
          state.restorePasswordData.email_logs = action.payload.email_logs;
        }
        if (action.payload.otp_codes) {
          state.restorePasswordData.otp_codes = action.payload.otp_codes;
        }
      })
      .addCase(postRestorePasswordInitiate.rejected, (state, action) => {
        state.isLoading = false;
        state.responseErrors.push(action.payload);
        state.status = "error";
      })

      // Confirm restore password
      .addCase(postRestorePasswordConfirm.pending, (state) => {
        state.isLoading = true;
        state.responseErrors = [];
      })
      .addCase(postRestorePasswordConfirm.fulfilled, (state, action) => {
        state.isLoading = false;
        state.responseErrors = [];
        state.status = "confirmed";
      })
      .addCase(postRestorePasswordConfirm.rejected, (state, action) => {
        state.isLoading = false;
        state.responseErrors.push(action.payload);
        state.status = "error";
      })

      // Complete restore password
      .addCase(postRestorePasswordComplete.pending, (state) => {
        state.isLoading = true;
        state.responseErrors = [];
      })
      .addCase(postRestorePasswordComplete.fulfilled, (state, action) => {
        state.isLoading = false;
        state.responseErrors = [];
        state.status = "completed";
        state.restorePasswordData = {
          user: { email: null },
          otp: null,
          new_password: null,
          email_logs: [],
          otp_codes: [],
        };
      })
      .addCase(postRestorePasswordComplete.rejected, (state, action) => {
        state.isLoading = false;
        state.responseErrors.push(action.payload);
        state.status = "error";
      })

      // Resend code
      .addCase(postRestorePasswordResendCode.pending, (state) => {
        state.isLoading = true;
        state.responseErrors = [];
      })
      .addCase(postRestorePasswordResendCode.fulfilled, (state, action) => {
        state.isLoading = false;
        state.responseErrors = [];
        state.status = "code_resent";
        if (action.payload.email_logs) {
          state.restorePasswordData.email_logs = action.payload.email_logs;
        }
        if (action.payload.otp_codes) {
          state.restorePasswordData.otp_codes = action.payload.otp_codes;
        }
      })
      .addCase(postRestorePasswordResendCode.rejected, (state, action) => {
        state.isLoading = false;
        state.responseErrors.push(action.payload);
        state.status = "error";
      });
  },
});

export const { updateRestorePasswordData, resetRestorePasswordState } =
  restorePasswordSlice.actions;

export default restorePasswordSlice.reducer;
