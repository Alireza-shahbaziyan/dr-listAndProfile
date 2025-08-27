import { createSlice } from '@reduxjs/toolkit';
import {
  fetchStates,
  fetchServices,
  fetchCitys,
  fetchskills,
  fetchForSearchDropsItems,
  fetchNeighborhoods
} from '@/app/features/thunks/filtersThunks';
import { initialState } from '@/app/features/initialState/filterInitialState';
import { handleRejected, handlePending } from '@/handlers/ExtraReducersHandlers/handlers';

const filtersSlice = createSlice({
  name: 'options',
  initialState,

  reducers: {
    resetFilters: (state) => {
      state.filters = initialState.filters;
    },
  },

  extraReducers: (builder) => {
    const cases = [
      {
        thunk: fetchStates,
        onFulfilled: (state, action) => {
          state.filters.states = action.payload;
        },
      },
      {
        thunk: fetchServices,
        onFulfilled: (state, action) => {
          state.filters.services = action.payload;
        },
      },
      {
        thunk: fetchCitys,
        onFulfilled: (state, action) => {
          state.filters.citys = action.payload;
        },
      },
      {
        thunk: fetchskills,
        onFulfilled: (state, action) => {
          state.filters.skills = action.payload;
        },
      },{
        thunk:fetchNeighborhoods,
        onFulfilled:(state,action)=>{
          state.filters.neighborhoods =  action.payload
        }
      },
      {
        thunk: fetchForSearchDropsItems,
        onFulfilled: (state, action) => {
          const [key, value] = action.payload;
          if (Object.prototype.hasOwnProperty.call(state.filters, key)) {
            state.filters[key] = value;
          }
        },
      }
    ];

    cases.forEach(({ thunk, onFulfilled }) => {
      builder
        .addCase(thunk.pending, handlePending)
        .addCase(thunk.fulfilled, (state, action) => {
          state.loading = false;
          onFulfilled(state, action);
        })
        .addCase(thunk.rejected, handleRejected);
    });
  },
});

export const { resetFilters } = filtersSlice.actions;
export default filtersSlice.reducer;
