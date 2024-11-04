import { useCookie } from '@/hooks/useCookie';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { path } from './path';
import { useFormateTaxNumber } from '@/hooks/useFormateTaxNumber';
import { useUnformateTaxNumber } from '@/hooks/useUnformateTaxNumber';
import { useFormatePhone } from '@/hooks/useFormatePhone';

const ACCESS_TOKEN = useCookie('access_token');

//! get
export const getVacanciesListForApplicant = createAsyncThunk(
  'accountUser/getVacancyListForApplicant',
  async (_, thunkAPI) => {
    try {
      const response = await fetch(`${path}/vacancies/applicant/`, {
        headers: {
          'Content-Type': 'application/json',
          // Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
      });
      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.log('Error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const vacancyListForApplicant = await response.json();
      console.log(response, vacancyListForApplicant);
      return vacancyListForApplicant;
    } catch (error) {
      console.error('Get data error:', error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

export const getVacancyForApplicant = createAsyncThunk(
  'accountUser/getVacancyForApplicant',
  async (vacancy_id, thunkAPI) => {
    try {
      const response = await fetch(
        `${path}/vacancies/applicant/${vacancy_id}`,
        {
          headers: {
            'Content-Type': 'application/json',
            // Authorization: `Bearer ${ACCESS_TOKEN}`,
          },
        }
      );
      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.log('Error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const vacancyForApplicant = await response.json();
      console.log(response, vacancyForApplicant);
      return vacancyForApplicant;
    } catch (error) {
      console.error('Get data error:', error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

export const getVacanciesListForEmployer = createAsyncThunk(
  'accountUser/getVacanciesListForEmployer',
  async (_, thunkAPI) => {
    try {
      const response = await fetch(`${path}/vacancies/employer/`, {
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

      const vacancyListForEmployer = await response.json();
      console.log(response, vacancyListForEmployer);
      return vacancyListForEmployer;
    } catch (error) {
      console.error('Get data error:', error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);
//! post
export const postVacancy = createAsyncThunk(
  'accountUser/postVacancy',
  async ({ data }, thunkAPI) => {
    try {
      const response = await fetch(`${path}/vacancies/employer/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',

          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
        body: JSON.stringify(data),
      });
      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.log('Error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const vacancytData = await response.json();
      console.log(response, vacancytData);
      return vacancytData;
    } catch (error) {
      console.error('Get data error:', error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);
//! patch
export const patchApplicantData = createAsyncThunk(
  'accountUser/patchApplicantData',
  async ({ user_id, data }, thunkAPI) => {
    try {
      const response = await fetch(`${path}/applicant/${user_id}/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',

          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
        body: JSON.stringify(data),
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

export const patchEmployerData = createAsyncThunk(
  'accountUser/patchEmployerData',
  async ({ user_id, data }, thunkAPI) => {
    try {
      const unformattedTaxNumber = useUnformateTaxNumber(data.tux_number);
      const response = await fetch(`${path}/employer/${user_id}/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
        body: JSON.stringify({
          company_name: data.company_name,
          tux_number: unformattedTaxNumber,
          legal_address: data.legal_address,
          url: data.url,
          description: data.description,
          user: {
            email: data.user.email,
            phone: data.user.phone,
          },
        }),
      });
      console.log('Response status:', response.status);
      if (!response.ok) {
        const errorText = await response.text();
        console.log('Error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const employerData = await response.json();
      if (employerData.tux_number) {
        employerData.tux_number = useFormateTaxNumber(employerData.tux_number);
      }
      if (employerData.user.phone) {
        employerData.user.phone = useFormatePhone(employerData.user.phone);
      }
      console.log(response, employerData);
      return employerData;
    } catch (error) {
      console.error('Get data error:', error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);
export const patchEmployerLogo = createAsyncThunk(
  'accountUser/patchEmployerLogo',
  async ({ user_id, data }, thunkAPI) => {
    try {
      const formData = new FormData();
      formData.append('logo', data);
      const response = await fetch(`${path}/employer/${user_id}/`, {
        method: 'PATCH',
        headers: {
          // 'Content-Type': 'application/json',
          // 'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
        body: formData,
      });
      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.log('Error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const employerData = await response.json();
      if (employerData.tux_number) {
        employerData.tux_number = useFormateTaxNumber(employerData.tux_number);
      }
      if (employerData.user.phone) {
        employerData.user.phone = useFormatePhone(employerData.user.phone);
      }
      console.log(response, employerData);
      return employerData;
    } catch (error) {
      console.error('Get data error:', error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);
//! delete
export const deleteApplicantData = createAsyncThunk(
  'accountUser/deleteApplicantData',
  async ({ user_id, data }, thunkAPI) => {
    try {
      const response = await fetch(`${path}/applicant/${user_id}/delete/`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
        body: JSON.stringify(data),
      });
      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.log('Error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      console.log('User was deleted');
      return;
    } catch (error) {
      console.error('Get data error:', error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

export const deleteEmployerData = createAsyncThunk(
  'accountUser/deleteEmployerData',
  async (user_id, thunkAPI) => {
    try {
      const response = await fetch(`${path}/employer/${user_id}/delete/`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
        body: JSON.stringify(data),
      });
      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.log('Error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      console.log('User was deleted');
      return;
    } catch (error) {
      console.error('Get data error:', error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

const initialState = {
  vacancy: {
    id: null,
    language: [{ language: null, language_level: null }],
    position: null,
    description: null,
    qualification_requirements: null,
    responsibilities: null,
    work_schedule: [],
    work_format: [],
    address: null,
    city: null,
    conditions: null,
    education_level: null, //integer
    experience_from: null, //integer
    experience_to: null, //integer
    is_active: true,
    is_archieved: false,
    salary_from: null, //integer
    salary_to: null, //integer
    remote_is_available: false,
    no_experience: false,
    created_at: null,
    is_moderated: true,
    is_favorited: false,
    employer: { company_name: null, logo: null },
  },
  vacanciesList: [],
  isLoading: false,
};

const vacancySlice = createSlice({
  name: 'vacancy',
  initialState,
  reducers: {
    updateVacancyKey: (state, action) => {
      const { key, data } = action.payload;
      if (state.vacancy[`${key}`] !== undefined) {
        state.vacancy[`${key}`] = data;
      }
    },
    updateVacancy: (state, action) => {
      const { data } = action.payload;
      if (state.vacancy !== undefined) {
        state.vacancy = data;
      }
    },
  },
  // extraReducers: (builder) => {
  //   //!get
  //   builder.addCase(getApplicantData.pending, (state, action) => {
  //     state.isLoading = true;
  //   });
  //   builder.addCase(getApplicantData.fulfilled, (state, action) => {
  //     state.isLoading = false;
  //     state.applicant = action.payload;
  //   });
  //   builder.addCase(getApplicantData.rejected, (state, action) => {
  //     state.isLoading = false;
  //     console.log('Fail to get user data');
  //   });
  //   builder.addCase(getEmployerData.pending, (state, action) => {
  //     state.isLoading = true;
  //   });
  //   builder.addCase(getEmployerData.fulfilled, (state, action) => {
  //     state.isLoading = false;
  //     state.employer = action.payload;
  //   });
  //   builder.addCase(getEmployerData.rejected, (state, action) => {
  //     state.isLoading = false;
  //     console.log('Fail to get user data');
  //   });
  //   //!patch
  //   builder.addCase(patchApplicantData.pending, (state, action) => {
  //     state.isLoading = true;
  //   });
  //   builder.addCase(patchApplicantData.fulfilled, (state, action) => {
  //     state.isLoading = false;
  //     state.applicant = action.payload;
  //   });
  //   builder.addCase(patchApplicantData.rejected, (state, action) => {
  //     state.isLoading = false;
  //     console.log('Fail to get user data');
  //   });
  //   builder.addCase(patchEmployerData.pending, (state, action) => {
  //     state.isLoading = true;
  //   });
  //   builder.addCase(patchEmployerData.fulfilled, (state, action) => {
  //     state.isLoading = false;
  //     state.employer = action.payload;
  //   });
  //   builder.addCase(patchEmployerData.rejected, (state, action) => {
  //     state.isLoading = false;
  //     console.log('Fail to get user data');
  //   });
  //   builder.addCase(patchEmployerLogo.pending, (state, action) => {
  //     state.isLoading = true;
  //   });
  //   builder.addCase(patchEmployerLogo.fulfilled, (state, action) => {
  //     state.isLoading = false;
  //     state.employer = action.payload;
  //   });
  //   builder.addCase(patchEmployerLogo.rejected, (state, action) => {
  //     state.isLoading = false;
  //     console.log('Fail to get user data');
  //   });
  //   //!Delete
  //   builder.addCase(deleteApplicantData.pending, (state, action) => {
  //     state.isLoading = true;
  //   });
  //   builder.addCase(deleteApplicantData.fulfilled, (state, action) => {
  //     state.isLoading = false;
  //     state.applicant = action.payload;
  //   });
  //   builder.addCase(deleteApplicantData.rejected, (state, action) => {
  //     state.isLoading = false;
  //     console.log('Fail to get user data');
  //   });
  //   builder.addCase(deleteEmployerData.pending, (state, action) => {
  //     state.isLoading = true;
  //   });
  //   builder.addCase(deleteEmployerData.fulfilled, (state, action) => {
  //     state.isLoading = false;
  //     state.employer = action.payload;
  //   });
  //   builder.addCase(deleteEmployerData.rejected, (state, action) => {
  //     state.isLoading = false;
  //     console.log('Fail to get user data');
  //   });
  // },
});

export const { updateVacancy, updateVacancyKey } = vacancySlice.actions;

export default vacancySlice.reducer;
