import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { path } from './constBackend';

export const postApplicantData = createAsyncThunk(
  'autorizationAndRegistration/postApplicantData',
  async (applicantData, thunkAPI) => {
    try {
      // const response = await fetch('/api/registration/applicant/', {
      const response = await fetch(`${path}/registration/applicant/`, {
        method: 'POST',
        // mode: no - cors,
        headers: {
          'Content-Type': 'application/json',
          //  'Origin': 'http://localhost:3000',
          //  'Access-Control-Allow-Origin': 'http://localhost:3000',

          // 'Access-Control-Request-Method': 'POST',
          // 'Access-Control-Request-Headers': 'content-type',
        },
        body: JSON.stringify(applicantData),
      });

      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.log('Error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const responseApplicantData = await response.json();
      return responseApplicantData;
    } catch (error) {
      console.error('Registration error:', error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);
// export const postApplicantData = createAsyncThunk(
//   'autorizationAndRegistration/postApplicantData',
//   async (applicantData, thunkAPI) => {
//     try {
//       const response = await fetch(
//         'https://api.test.job.akatosphere.ru/registration/applicant/',
//         {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//             Origin: 'http://localhost:3000',

//             'Access-Control-Request-Method': 'POST',
//             'Access-Control-Request-Headers': 'content-type',
//           },

//           body: JSON.stringify(applicantData),
//         }
//       );

//       if (!response.ok) {
//         const errorData = await response.json().catch(() => ({}));
//         throw new Error(
//           errorData.message || `HTTP error! status: ${response.status}`
//         );
//       }

//       const responseApplicantData = await response.json();
//       return responseApplicantData;
//     } catch (error) {
//       console.error('Registration error details:', {
//         message: error.message,
//         stack: error.stack,
//       });
//       return thunkAPI.rejectWithValue({
//         message: error.message || 'Failed to post data about applicant',
//       });
//     }
//   }
// );

export const postEmployerData = createAsyncThunk(
  'autorizationAndRegistration/postEmployerData',
  async (employerData, thunkAPI) => {
    try {
      const response = await fetch(`${path}/registration/employer/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(employerData),
      });
      if (response.ok) {
        const responseEmplyerData = await response.json();
        console.log(response, responseEmplyerData);
        return responseEmplyerData;
      } else {
        throw new Error('Failed to post data about employer');
      }
    } catch (error) {
      console.error(error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

export const postVerifyData = createAsyncThunk(
  'autorizationAndRegistration/postVerifyData',
  async (verifyData, thunkAPI) => {
    try {
      const response = await fetch(`${path}/registration/verify/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(verifyData),
      });
      if (response.ok) {
        const responseVerifyData = await response.json();
        console.log(response, responseVerifyData);
        return responseVerifyData;
      } else {
        throw new Error('Failed to post data about verify');
      }
    } catch (error) {
      console.error(error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

export const postResendEmailData = createAsyncThunk(
  'autorizationAndRegistration/postResendEmailData',
  async (email, thunkAPI) => {
    try {
      const response = await fetch(`${path}/resend-code/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(email),
      });
      if (response.ok) {
        const responseData = await response.json();
        console.log(response, responseData);
        return responseData;
      } else {
        throw new Error('Failed to post data about email');
      }
    } catch (error) {
      console.error(error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

//! authorization
export const postAutorizationData = createAsyncThunk(
  'autorizationAndRegistration/postAutorizationData',
  async (autorizationData, thunkAPI) => {
    try {
      const response = await fetch(`${path}/login/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(autorizationData),
      });
      if (response.ok) {
        const responseAutorizationData = await response.json();
        console.log(response, responseAutorizationData);
        return responseAutorizationData;
      } else {
        throw new Error('Failed to post data about autorization');
      }
    } catch (error) {
      console.error(error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

export const postAutorizationRefreshData = createAsyncThunk(
  'autorizationAndRegistration/postAutorizationRefreshData',
  async (autorizationData, thunkAPI) => {
    try {
      const response = await fetch(`${path}/login/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(autorizationData),
      });
      if (response.ok) {
        const responseAutorizationData = await response.json();
        console.log(response, responseAutorizationData);
        return responseAutorizationData;
      } else {
        throw new Error('Failed to post data about autorization');
      }
    } catch (error) {
      console.error(error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

const autorizationAndRegistrationSlice = createSlice({
  name: 'autorizationAndRegistration',
  initialState: {
    registrationData: {
      mode: {
        mode: null,
      },
      applicant: {
        email: null,
        first_name: null,
        last_name: null,
        password: null,
      },
      employer: {
        email: null,
        company_name: null,
        tux_number: null,
        password: null,
      },
      verify: {
        email: null,
        otp: null,
      },
    },
    autorizationData: {
      email: null,
      password: null,
    },
    keys: {},
    isLoading: false,
  },
  reducers: {
    updateRegistrationData: (state, action) => {
      const { nameKey, data } = action.payload;
      if (state.registrationData[`${nameKey}`] !== undefined) {
        state.registrationData[`${nameKey}`] = data;
      }
    },
    updateAuthorizationData: (state, action) => {
      const { nameKey, data } = action.payload;
      if (state[`${nameKey}`] !== undefined) {
        state[`${nameKey}`] = data;
      }
    },
  },
  extraReducers: (builder) => {
    //! post applicant
    // builder.addCase(postApplicantData.pending, (state, action) => {
    //   state.isLoading = true;
    // });
    builder.addCase(postApplicantData.fulfilled, (state, action) => {
      // state.isLoading = false;
      // state.registrationData.applicant = action.payload;
      console.log('Post applicant registration data');
    });
    builder.addCase(postApplicantData.rejected, (state, action) => {
      // state.isLoading = false;
      console.log(
        'Fetch error to post applicant registration data',
        action.payload
      );
    });
    //! post employer
    // builder.addCase(postEmployerData.pending, (state, action) => {
    //   state.isLoading = true;
    // });
    builder.addCase(postEmployerData.fulfilled, (state, action) => {
      // state.isLoading = false;
      // state.registrationData.employer = action.payload;
      console.log('Post employer registration data');
    });
    builder.addCase(postEmployerData.rejected, (state, action) => {
      // state.isLoading = false;
      console.log(
        'Fetch error to post employer registration data',
        action.payload
      );
    });
    //! post verify
    // builder.addCase(postVerifyData.pending, (state, action) => {
    //   state.isLoading = true;
    // });
    builder.addCase(postVerifyData.fulfilled, (state, action) => {
      // state.isLoading = false;
      // state.registrationData.employer = action.payload;
      console.log('Post verify');
    });
    builder.addCase(postVerifyData.rejected, (state, action) => {
      // state.isLoading = false;
      console.log(
        'Fetch error to post verify registration data',
        action.payload
      );
    });
    //! post resend code
    // builder.addCase(postResendEmailData.pending, (state, action) => {
    //   state.isLoading = true;
    // });
    builder.addCase(postResendEmailData.fulfilled, (state, action) => {
      // state.isLoading = false;
      // state.registrationData.employer = action.payload;
      console.log('Post postResendEmailData');
    });
    builder.addCase(postResendEmailData.rejected, (state, action) => {
      // state.isLoading = false;
      console.log('Fetch error to post postResendEmailData', action.payload);
    });
    //! post authorization
    // builder.addCase(postAutorizationData.pending, (state, action) => {
    //   state.isLoading = true;
    // });
    builder.addCase(postAutorizationData.fulfilled, (state, action) => {
      // state.isLoading = false;
      state.registrationData.employer = action.payload;
      console.log('Post autorization');
    });
    builder.addCase(postAutorizationData.rejected, (state, action) => {
      // state.isLoading = false;
      console.log('Fetch error to post autorization data', action.payload);
    });
    //! post authorization refresh
    // builder.addCase(postAutorizationRefreshData.pending, (state, action) => {
    //   state.isLoading = true;
    // });
    builder.addCase(postAutorizationRefreshData.fulfilled, (state, action) => {
      // state.isLoading = false;
      state.registrationData.employer = action.payload;
      console.log('Post autorization');
    });
    builder.addCase(postAutorizationRefreshData.rejected, (state, action) => {
      // state.isLoading = false;
      console.log('Fetch error to post autorization data', action.payload);
    });
  },
});

export const { updateAuthorizationData, updateRegistrationData } =
  autorizationAndRegistrationSlice.actions;

export default autorizationAndRegistrationSlice.reducer;
