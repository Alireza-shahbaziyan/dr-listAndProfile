/*
    This slice manages the state of the doctor feature in the application.
    It includes actions to set, update, and reset a single doctor's state.
    Note: This is for a single doctor, not a list of doctors.
*/
import { createSlice } from "@reduxjs/toolkit";
import { singleDocotrThunks } from "../thunks/singleDocotrThunks";
import initialState from "../initialState/doctorInitialState";


const doctorSlice = createSlice({
    name :'doctor',
    initialState,
    reducers:{
        setmodalSize(state){
            state.modalSize = ! state.modalSize
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(singleDocotrThunks.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(singleDocotrThunks.fulfilled, (state, action) => {
                state.loading = false;
                state.doctor = action.payload;
            })
            .addCase(singleDocotrThunks.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Failed to fetch doctor';
            });
    },
});
export const {setmodalSize}=doctorSlice.actions
export default doctorSlice.reducer;