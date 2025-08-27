import { createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState/doctorsInitialState';
import { fetchDoctors } from '../thunks/doctorsThunks';
import { sortDoctorsByScore } from '@/utils/sortDoctors';


const doctorsSlice = createSlice({
  name: 'doctors',
  initialState,
  reducers: {
    setFilter: (state, action) => {
      const { key, value } = action.payload;
      state.filters[key] = value;
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
    },
    resetDoctorsList: (state) => {
      state.doctors = [];
      state.nextPage = null;
    },
    incrementSize: (state) => {
      state.size += 20; // Increment size by 5
      // load morew doctors and add them to the existing list
    },
    // sorts options 
    sortCurrentDoctorsByScore: (state, action) => {
      const direction = action?.payload?.direction ?? 'desc';
      // state.doctors ممکن است undefined باشد — محافظت شده
      state.doctors = sortDoctorsByScore(state.doctors ?? [], direction);
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Doctors
      .addCase(fetchDoctors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDoctors.fulfilled, (state, action) => {
        state.loading = false;

        // Check if this fetch is meant to append or replace
        const isAppend = action.meta.arg?.append;

        if (isAppend) {
          // Append to existing list
          state.doctors = [...state.doctors, ...action.payload.results];
        } else {
          // Replace entire list
          state.doctors = action.payload.results;
        }

        state.nextPage = action.payload.next;
        state.count = action.payload.count;
        state.previousPage = action.payload.previous;
        state.meta = action.payload.meta || initialState.meta;
      })
      .addCase(fetchDoctors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
  },
});

export const { setFilter, clearFilters, resetDoctorsList, incrementSize ,sortCurrentDoctorsByScore} = doctorsSlice.actions;
export default doctorsSlice.reducer;