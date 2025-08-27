import { configureStore } from '@reduxjs/toolkit';
import doctorsReducer from './features/slices/doctorsSlice';
import filtersSlice from './features/slices/filtersSlice';
import doctorReduser from './features/slices/doctorSlice';
export const store = configureStore({
  reducer: {
    doctors: doctorsReducer,
    filters:filtersSlice,
    doctor: doctorReduser,
  },
});