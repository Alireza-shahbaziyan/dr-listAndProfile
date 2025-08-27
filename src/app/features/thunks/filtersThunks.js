import { createAsyncThunk } from "@reduxjs/toolkit";
import getFilterOptions from '@/services/getFilterOptions'
import { formatskills, formatStates, formatServices, formatCitys } from "@/utils/formatFilterOptions";

export const fetchStates = createAsyncThunk(
    "filters/fetchCities",
    async (url = "/doctors/states", thunkAPI) => {
        try {
            const response = await getFilterOptions(url);
            return formatStates(response?.data ?? []);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "An error occurred while fetching States.");
        }
    }
)

export const fetchServices = createAsyncThunk(
    "filters/fetchServices",
    async (url = "doctors/services/?size=20", thunkAPI) => {
        try {
            const response = await getFilterOptions(url);
            return formatServices(response?.data.results ?? []);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "An error occurred while fetching Services.");
        }
    }
)

export const fetchCitys = createAsyncThunk(
    'filters/fetchCitys',
    async (url = 'doctors/states/tehran/districts/', thunkAPI) => {
        try {
            const response = await getFilterOptions(url);
            return formatCitys(response?.data ?? [])
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "An error occurred while fetching Citys.");
        }
    }
)

export const fetchNeighborhoods = createAsyncThunk(
    'neighborhoods/fetchNeighborhoods',
    async (url = 'doctors/districts/tehran/neighborhoods/', thunkAPI) => {
        try {
            console.log('url for niber',url);
            
            const response = await getFilterOptions(url);
            return formatStates(response.data ?? [])
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "An error occurred while fetching Neighborhoods.");
        }
    }
)

export const fetchskills = createAsyncThunk(
    'skills/fetchSpecialty',
    async (url = 'doctors/skills/?size=50', thunkAPI) => {
        try {
            const response = await getFilterOptions(url);
            return formatskills(response?.data.results ?? []);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "An error occurred while fetching Skills")
        }
    }
)


export const fetchForSearchDropsItems = createAsyncThunk(
    'searchDropdownnItems/searchItems',
    async ({ urlSlug, value }, thunkAPI) => {
        try {
            const response = await getFilterOptions(`doctors/${urlSlug}/?search=${value}&size=10`);
            return [urlSlug, formatServices(response?.data.results ?? [])]

        } catch (error) {
            return thunkAPI.rejectWithValue(error.response?.data || "---YOU HAVE ERROR IN SEARCHING FILTERS")
        }
    }
)
