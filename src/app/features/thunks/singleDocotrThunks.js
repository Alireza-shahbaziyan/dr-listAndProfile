import { createAsyncThunk } from '@reduxjs/toolkit';
import { getDoctors } from '@/services/doctorService';

export const singleDocotrThunks = createAsyncThunk(
  'doctor/fetchDoctor',
  async (url, thunkAPI) => {
    try {
      const response = await getDoctors(url);
      return response.data; 
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || 'Error fetching doctor');
    }
  }
);
