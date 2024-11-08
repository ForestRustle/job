import { useCookie } from '@/hooks/useCookie';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { path } from './path';

const ACCESS_TOKEN = useCookie('access_token');

//! get
export const getResumeById = createAsyncThunk(
  'resume/getResumeById',
  async ({ id_resume }, thunkAPI) => {
    try {
      const response = await fetch(`${path}/resume/detail/${id_resume}/`, {
        headers: {
          'Content-Type': 'application/json',
          // Authorization: `Bearer ${ACCESS_TOKEN}`,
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
      console.log(response, responseJson);
      return responseJson;
    } catch (error) {
      console.error('Get data error:', error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

export const getResumeList = createAsyncThunk(
  'resume/getResumeList',
  async ({ data }, thunkAPI) => {
    try {
      const queryParams = new URLSearchParams({
        salary: data.salary,
        schedule: data.schedule,
        work_format: data.work_format,
        education: data.education,
        job_title: data.job_title,
        city: data.city,
        experience_from: data.experience_from,
        experience_to: data.experience_to,
        no_experience: data.no_experience,
        page: data.page,
        page_size: data.page_size,
      }).toString();
      const response = await fetch(`${path}/resume/list/?${queryParams}`, {
        headers: {
          'Content-Type': 'application/json',
          // Authorization: `Bearer ${ACCESS_TOKEN}`,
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
      console.log(response, responseJson);
      return responseJson;
    } catch (error) {
      console.error('Get data error:', error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

//! post
export const postResumeEducation = createAsyncThunk(
  'resume/postResumeEducation',
  async (data, thunkAPI) => {
    try {
      const response = await fetch(`${path}/resume/education/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
        body: JSON.stringify(data),
      });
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

export const postResumeExperience = createAsyncThunk(
  'resume/postResumeExperience',
  async ({ data }, thunkAPI) => {
    try {
      const response = await fetch(`${path}/resume/experience/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
        body: JSON.stringify(data),
      });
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

export const postResumeLanguage = createAsyncThunk(
  'resume/postResumeLanguage',
  async (data, thunkAPI) => {
    try {
      const response = await fetch(`${path}/resume/language/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
        body: JSON.stringify(data),
      });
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

export const postResumePortfolio = createAsyncThunk(
  'resume/postResumePortfolio',
  async ({ data }, thunkAPI) => {
    try {
      const response = await fetch(`${path}/resume/portfolio/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
        body: JSON.stringify(data),
      });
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

export const postResume = createAsyncThunk(
  'resume/postResume',
  async ({ data }, thunkAPI) => {
    try {
      const response = await fetch(`${path}/resume/resume/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
        body: JSON.stringify(data),
      });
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

export const postResumeTraining = createAsyncThunk(
  'resume/postResumeTraining',
  async ({ data }, thunkAPI) => {
    try {
      const response = await fetch(`${path}/resume/resume/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
        body: JSON.stringify(data),
      });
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

//! patch
export const patchResumeById = createAsyncThunk(
  'resume/patchResumeById',
  async ({ id_resume, data }, thunkAPI) => {
    try {
      const response = await fetch(`${path}/resume/detail/${id_resume}/`, {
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
export const patchResumeEducation = createAsyncThunk(
  'resume/patchResumeEducation',
  async ({ id_resume, data }, thunkAPI) => {
    try {
      const response = await fetch(`${path}/resume/education/${id_resume}/`, {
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
export const patchResumeExperience = createAsyncThunk(
  'resume/patchResumeExperience',
  async ({ id_resume, data }, thunkAPI) => {
    try {
      const response = await fetch(`${path}/resume/experience/${id_resume}/`, {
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
export const patchResumeLanguage = createAsyncThunk(
  'resume/patchResumeLanguage',
  async ({ id_resume, data }, thunkAPI) => {
    try {
      const response = await fetch(`${path}/resume/language/${id_resume}/`, {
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
export const patchResumePortfolio = createAsyncThunk(
  'resume/patchResumePortfolio',
  async ({ id_resume, data }, thunkAPI) => {
    try {
      const response = await fetch(`${path}/resume/portfolio/${id_resume}/`, {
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
export const patchResume = createAsyncThunk(
  'resume/patchResume',
  async ({ id_resume, data }, thunkAPI) => {
    try {
      const response = await fetch(`${path}/resume/resume/${id_resume}/`, {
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
export const patchResumeTrainiing = createAsyncThunk(
  'resume/patchResumeTrainiing',
  async ({ id_resume, data }, thunkAPI) => {
    try {
      const response = await fetch(`${path}/resume/training/${id_resume}/`, {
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

//! put
export const putResume = createAsyncThunk(
  'resume/putResume',
  async ({ id_resume, data }, thunkAPI) => {
    try {
      const response = await fetch(`${path}/vacancies/${id_resume}/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
        body: JSON.stringify(data),
      });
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

//! delete
export const deleteAllVacancies = createAsyncThunk(
  'resume/deleteAllVacancies',
  async (_, thunkAPI) => {
    try {
      const response = await fetch(`${path}/vacancies/employer/delete_all/`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
      });
      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        const errorObject = JSON.parse(errorText);
        console.log('Error response:', errorObject);
        return thunkAPI.rejectWithValue(errorObject);
      }

      console.log('Vacancies was deleted');
      return;
    } catch (error) {
      console.error('Get data error:', error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);
export const deleteVacancy = createAsyncThunk(
  'resume/deleteVacancy',
  async (id_resume, thunkAPI) => {
    try {
      const response = await fetch(`${path}/vacancies/employer/${id_resume}/`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
      });
      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        const errorObject = JSON.parse(errorText);
        console.log('Error response:', errorObject);
        return thunkAPI.rejectWithValue(errorObject);
      }

      console.log('Vacancy was deleted');
      return;
    } catch (error) {
      console.error('Get data error:', error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);
export const deleteVacancyFromApplicantFavorite = createAsyncThunk(
  'resume/deleteVacancyFromApplicantFavorite',
  async (id_resume, thunkAPI) => {
    try {
      const response = await fetch(`${path}/vacancies/${id_resume}/favorite/`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
      });
      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        const errorObject = JSON.parse(errorText);
        console.log('Error response:', errorObject);
        return thunkAPI.rejectWithValue(errorObject);
      }

      console.log('Vacancy was deleted from fav');
      return;
    } catch (error) {
      console.error('Get data error:', error);
      return thunkAPI.rejectWithValue({ message: error.message });
    }
  }
);

const initialState = {
  resume: {
    id: null, //integer
    first_name: null,
    last_name: null,
    email: null,
    phone: null,
    experience: [
      {
        id: null, //integer
        responsibility: null,
        achievements: null,
        start_month: null, //integer
        start_year: null, //integer
        end_month: null, //integer
        end_year: null, //integer
        to_date: false, //boolean
        company_name: null,
        profession: null,
        resume: null, //integer
      },
    ],
    education: [
      {
        id: null, //integer
        education_level: null, //integer
        institute_name: null,
        faculty: null,
        profession: null,
        education_end_year: null, //integer
        resume: null,
      },
    ],
    language: [
      {
        id: null, //integer
        language: null, //integer
        language_level: null, //integer
        resume: null, //integer
        vacancy: null, //integer
      },
    ],
    training: [
      {
        id: null, //integer
        institute_name: null,
        faculty: null,
        profession: null,
        training_end_year: null, //integer
        certificate: null,
        resume: null, //integer
      },
    ],
    portfolio: [
      {
        id: null, //integer
        portfolio_description: null,
        portfolio_link: null,
        portfolio_file: null,
        resume: null, //integer
      },
    ],
    job_title: null,
    salary: null, //integer
    schedule: null,
    work_format: null,
    sex: null, //MALE FEMALE
    city: null,
    remote_is_available: false, //boolean
    birth_date: false, //boolean
    only_year: null, //integer
    photo: null,
    no_experience: false, //boolean
    about_self: null,
    date_of_creation: null,
  },
  resumeList: [],
  responseErrors: [],
  isLoading: false,
};

const resumeSlice = createSlice({
  name: 'resume',
  initialState,
  reducers: {
    updateResumeKey: (state, action) => {
      const { key, data } = action.payload;
      if (state.resume[`${key}`] !== undefined) {
        state.resume[`${key}`] = data;
      }
    },
    updateResume: (state, action) => {
      const { key, data } = action.payload;
      if (state[`${key}`] !== undefined) {
        state[`${key}`] = data;
      }
    },
    addLanguage(state) {
      state.vacancy.language.push({ language: '', language_level: '' });
    },
    deleteLanguage(state, action) {
      state.vacancy.language.splice(action.payload, 1);
    },
    updateLanguage(state, action) {
      state.vacancy.language[action.payload.index][action.payload.key] =
        action.payload.value;
    },
    setLanguage(state, action) {
      state.vacancy.language = action.payload;
    },
  },
  extraReducers: (builder) => {
    //!get
    builder.addCase(getVacanciesListForApplicant.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getVacanciesListForApplicant.fulfilled, (state, action) => {
      state.responseErrors = [];
      state.isLoading = false;
      state.vacanciesList = action.payload;
    });
    builder.addCase(getVacanciesListForApplicant.rejected, (state, action) => {
      state.responseErrors = [];
      state.responseErrors.push(action.payload);
      state.isLoading = false;
      console.log('Fail to get user data');
    });
    builder.addCase(getVacancyForApplicant.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getVacancyForApplicant.fulfilled, (state, action) => {
      state.responseErrors = [];
      state.isLoading = false;
      state.vacancy = action.payload;
    });
    builder.addCase(getVacancyForApplicant.rejected, (state, action) => {
      state.responseErrors = [];
      state.responseErrors.push(action.payload);
      state.isLoading = false;
      console.log('Fail to get user data');
    });
    builder.addCase(getVacanciesListForEmployer.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getVacanciesListForEmployer.fulfilled, (state, action) => {
      state.responseErrors = [];
      state.isLoading = false;
      state.vacanciesList = action.payload;
    });
    builder.addCase(getVacanciesListForEmployer.rejected, (state, action) => {
      state.responseErrors = [];
      state.responseErrors.push(action.payload);
      state.isLoading = false;
      console.log('Fail to get user data');
    });
    builder.addCase(getVacancyForEmployer.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getVacancyForEmployer.fulfilled, (state, action) => {
      state.responseErrors = [];
      state.isLoading = false;
      state.vacancy = action.payload;
    });
    builder.addCase(getVacancyForEmployer.rejected, (state, action) => {
      state.responseErrors = [];
      state.responseErrors.push(action.payload);
      state.isLoading = false;
      console.log('Fail to get user data');
    });
    //! post
    builder.addCase(postVacancy.fulfilled, (state, action) => {
      state.responseErrors = [];
      console.log('Post postVacancy registration data');
    });
    builder.addCase(postVacancy.rejected, (state, action) => {
      state.responseErrors = [];
      state.responseErrors.push(action.payload);
      console.log('Fetch error to postVacancy', action.payload);
    });
    builder.addCase(
      postVacancyToApplicantFavorite.fulfilled,
      (state, action) => {
        console.log('Post postVacancyToApplicantFavorite registration data');
      }
    );
    builder.addCase(
      postVacancyToApplicantFavorite.rejected,
      (state, action) => {
        console.log(
          'Fetch error to postVacancyToApplicantFavorite',
          action.payload
        );
      }
    );
    //!patch
    builder.addCase(patchResume.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(patchResume.fulfilled, (state, action) => {
      state.responseErrors = [];
      state.isLoading = false;
      state.vacancy = action.payload;
    });
    builder.addCase(patchResume.rejected, (state, action) => {
      state.responseErrors = [];
      state.responseErrors.push(action.payload);
      state.isLoading = false;
      console.log('Fail to get user data');
    });
    //! put
    builder.addCase(putResume.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(putResume.fulfilled, (state, action) => {
      state.responseErrors = [];
      state.isLoading = false;
      state.vacancy = action.payload;
    });
    builder.addCase(putResume.rejected, (state, action) => {
      state.responseErrors = [];
      state.responseErrors.push(action.payload);
      state.isLoading = false;
      console.log('Fail to putResume');
    });
    //!Delete
    builder.addCase(deleteAllVacancies.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(deleteAllVacancies.fulfilled, (state, action) => {
      state.responseErrors = [];
      state.isLoading = false;
      state.vacanciesList = action.payload;
    });
    builder.addCase(deleteAllVacancies.rejected, (state, action) => {
      state.responseErrors = [];
      state.responseErrors.push(action.payload);
      state.isLoading = false;
      console.log('Fail to get user data');
    });
    builder.addCase(deleteVacancy.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(deleteVacancy.fulfilled, (state, action) => {
      state.responseErrors = [];
      state.isLoading = false;
      state.vacancy = action.payload;
    });
    builder.addCase(deleteVacancy.rejected, (state, action) => {
      state.responseErrors = [];
      state.responseErrors.push(action.payload);
      state.isLoading = false;
      console.log('Fail to get user data');
    });
    builder.addCase(
      deleteVacancyFromApplicantFavorite.pending,
      (state, action) => {
        state.isLoading = true;
      }
    );
    builder.addCase(
      deleteVacancyFromApplicantFavorite.fulfilled,
      (state, action) => {
        state.isLoading = false;
        state.vacancy = action.payload;
      }
    );
    builder.addCase(
      deleteVacancyFromApplicantFavorite.rejected,
      (state, action) => {
        state.isLoading = false;
        console.log('Fail to get user data');
      }
    );
  },
});

export const {
  updateVacancy,
  updateVacancyKey,
  addLanguage,
  setLanguage,
  updateLanguage,
  deleteLanguage,
} = resumeSlice.actions;

export default resumeSlice.reducer;
