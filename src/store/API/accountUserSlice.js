import { useCookie } from '@/hooks/useCookie';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { path } from './path';

const ACCESS_TOKEN = useCookie('access_token');

export const getApplicantData = createAsyncThunk(
  'accountUser/getApplicantData',
  async (user_id, thunkAPI) => {
    try {
      const response = await fetch(`${path}/applicant/${user_id}/`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
      });
      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.log('Error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const applicantData = await response.json();
      console.log(response, applicantData);
      return applicantData;
    } catch (error) {
      console.error('Get data error:', error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

export const getEmployerData = createAsyncThunk(
  'accountUser/getEmployerData',
  async (user_id, thunkAPI) => {
    try {
      const response = await fetch(`${path}/employer/${user_id}/`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
      });
      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.log('Error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const employerData = await response.json();
      console.log(response, employerData);
      return employerData;
    } catch (error) {
      console.error('Get data error:', error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

const initialState = {
  applicant: {
    first_name: null,
    last_name: null,
    user: {
      email: null,
      phone: null,
    },
  },
  employer: {
    company_name: null,
    tux_number: null,
    logo: null,
    legal_address: null,
    url: null,
    description: null,
    user: {
      email: null,
      phone: null,
    },
  },
  isLoading: false,
};

const accountUserSlice = createSlice({
  name: 'accountUser',
  initialState,
  reducers: {
    updateAccountUser: (state, action) => {
      const { user, data } = action.payload;
      if (state[`${user}`] !== undefined) {
        state[`${user}`] = data;
      }
    },
  },
  extraReducers: (builder) => {
    //!get
    builder.addCase(getApplicantData.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getApplicantData.fulfilled, (state, action) => {
      state.isLoading = false;
      state.applicant = action.payload;
    });
    builder.addCase(getApplicantData.rejected, (state, action) => {
      state.isLoading = false;
      console.log('Fail to get user data');
    });
    builder.addCase(getEmployerData.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getEmployerData.fulfilled, (state, action) => {
      state.isLoading = false;
      state.employer = action.payload;
    });
    builder.addCase(getEmployerData.rejected, (state, action) => {
      state.isLoading = false;
      console.log('Fail to get user data');
    });
    //!patch
    //!Delete
  },
});

export const { updateAccountUser } = accountUserSlice.actions;

export default accountUserSlice.reducer;
