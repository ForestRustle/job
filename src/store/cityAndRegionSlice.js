import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const path = 'https://kladr-api.ru/api.php';
// const path = 'https://nominatim.openstreetmap.org/search';

export const getCityandRegionData = createAsyncThunk(
  'citiesAndRegions/getCityandRegionData',
  async (query, thunkAPI) => {
    try {
      // const response = await fetch(
      //   `https://nominatim.openstreetmap.org/search.php?q=${query}&format=json`,
      //   {
      const response = await fetch(`${path}?query=${query}&contentType=city`, {
        mode: 'no-cors',
        method: 'GET',
        headers: {
          token: key,
        },
        // headers: {
        //   'Accept-Language': 'ru',
        // },
      });
      console.log(`${path}?query=${query}&contentType=city`);
      if (response.ok) {
        console.log(response);
        const data = await response.json();
        const filteredData = data.filter(
          (item) => item.name !== 'Бесплатная версия kladr-api.ru'
        );
        console.log(data);
        console.log(filteredData);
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
      console.log(action, payload.error);
    });
  },
});

export const { updateUserText } = cityAndRegionSlice.actions;

export default cityAndRegionSlice.reducer;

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
// export const getCityandRegionData1 = createAsyncThunk(
//   'citiesAndRegions/getCityandRegionData',
//   async (query, thunkAPI) => {
//     try {
//       const response = await fetch(`${path}?query=Мос&contentType=city`, {
//         // const response = await fetch(`${path}?query=${query}&contentType=city`, {
//         mode: 'no-cors',
//         method: 'GET',
//         headers: {
//           token: key,
//         },
//       });
//       console.log(`${path}?query=${query}&contentType=city`);
//       if (response.ok) {
//         console.log(response);
//         const data = await response.json();
//         const filteredData = data.filter(
//           (item) => item.name !== 'Бесплатная версия kladr-api.ru'
//         );
//         console.log(data);
//         console.log(filteredData);
//         return filteredData;
//       } else {
//         throw new Error('Failed to fetch data');
//       }
//     } catch (error) {
//       console.error(error);
//       return thunkAPI.rejectWithValue(error);
//     }
//   }
// );
// export const getCityandRegionData2 = createAsyncThunk(
//   'citiesAndRegions/getCityandRegionData',
//   async (query, thunkAPI) => {
//     try {
//       const response = await fetch(`${path}?query=${query}&contentType=city`, {
//         mode: 'no-cors',
//         method: 'GET',
//       });

//       if (!response.ok) {
//         throw new Error('Failed to fetch data');
//       }

//       const data = await response.json();
//       const filteredData = data.filter(
//         (item) => item.name !== 'Бесплатная версия kladr-api.ru'
//       );
//       return filteredData;
//     } catch (error) {
//       console.error(error);
//       return thunkAPI.rejectWithValue(error.message);
//     }
//   }
// );

// const key = 'rKFidZhQBk7eYQQiBEaRn8ZbHeGYdRd5';
