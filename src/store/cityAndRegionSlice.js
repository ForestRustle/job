import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const path = 'https://nominatim.openstreetmap.org/search';

export const getCityandRegionData = createAsyncThunk(
  'citiesAndRegions/getCityandRegionData',
  async (query, thunkAPI) => {
    try {
      // const state = thunkAPI.getState();
      // const userText = state.citiesAndRegions.userText;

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
        // const filteredData = data.filter(
        //   (item) =>
        //     (item.type === 'city' ||
        //       item.type === 'state' ||
        //       item.type === 'town' ||
        //       item.type === 'village') &&
        //     (item.display_name.toLowerCase().includes(userText.toLowerCase()) ||
        //       (item.address.state &&
        //         item.address.state
        //           .toLowerCase()
        //           .includes(userText.toLowerCase())) ||
        //       (item.address.city &&
        //         item.address.city
        //           .toLowerCase()
        //           .includes(userText.toLowerCase())) ||
        //       (item.address.town &&
        //         item.address.town
        //           .toLowerCase()
        //           .includes(userText.toLowerCase())) ||
        //       (item.address.village &&
        //         item.address.village
        //           .toLowerCase()
        //           .includes(userText.toLowerCase())))
        // );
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
  userText: '',
  isLoading: false,
};

const cityAndRegionSlice = createSlice({
  name: 'citiesAndRegions',
  initialState,
  reducers: {
    updateUserText: (state, action) => {
      state.userText = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getCityandRegionData.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(getCityandRegionData.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
    });
    builder.addCase(getCityandRegionData.rejected, (state, action) => {
      state.isLoading = false;
      console.log('Fetch error');
    });
  },
});

export const { updateUserText } = cityAndRegionSlice.actions;

export default cityAndRegionSlice.reducer;
