import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const path = 'https://nominatim.openstreetmap.org/search';

export const getData = createAsyncThunk(
  'citiesAndRegions/getData',
  async (query, thunkAPI) => {
    try {
      const params = new URLSearchParams({
        q: query,
        country: 'Russia',
        format: 'json',
        addressdetails: '1',
        limit: '100',
        featuretype: 'city|state',
      });

      const response = await fetch(`${path}?${params}`);
      if (response.ok) {
        const data = await response.json();
        const filteredData = data.filter(
          (item) =>
            item.type === 'city' ||
            item.type === 'state' ||
            item.type === 'town' ||
            item.type === 'village'
        );
        return filteredData;
      } else {
        throw new Error('Failed to fetch data');
      }
    } catch (error) {
      console.error(error);
      return thunkAPI.rejectWithValue(error);
    }
  }
);

const initialState = {
  data: '',
  isLoading: false,
};

const cityAndRegionSlice = createSlice({
  name: 'citiesAndRegions',
  initialState,
  reducers: {
    updateAbout: (state, action) => {
      state.about = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getData.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getData.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
    });
    builder.addCase(getData.rejected, (state, action) => {
      state.isLoading = false;
      console.log('Fetch error');
    });
  },
});

export const { updateAbout } = cityAndRegionSlice.actions;

export default cityAndRegionSlice.reducer;
