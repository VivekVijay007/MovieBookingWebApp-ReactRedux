
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import data from '../../assets/Data.json'

export const getAllMovies = createAsyncThunk(
    'movie/getAllMovies',
    async () => {
        return data.movies;
    }
)

const movieSlice = createSlice({
    name: 'movie',

    initialState: {
        loading: true,
        allMovies: [],
        dummyAllMovies: [],
        error: ""
    },

    reducers: {
        searchMovies: (state, action) => {
            state.allMovies = state.dummyAllMovies.filter(item =>
                item.name.toLowerCase().includes(action.payload.toLowerCase())
            );
        }
    },

    extraReducers: (builder) => {

        builder.addCase(getAllMovies.pending, (state) => {
            state.loading = true;
            state.error = "";
        });

        builder.addCase(getAllMovies.fulfilled, (state, action) => {
            state.loading = false;
            state.allMovies = action.payload;
            state.dummyAllMovies = action.payload;
            state.error = "";
        });

        builder.addCase(getAllMovies.rejected, (state) => {
            state.loading = false;
            state.error = "API CALL ERROR";
        });

    }
});

export const { searchMovies } = movieSlice.actions;

export default movieSlice.reducer;
