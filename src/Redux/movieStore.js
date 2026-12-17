import { configureStore } from "@reduxjs/toolkit";
 import movieSlice from './slices/movieSlice'
 import bookingSlice from './slices/bookingSlice'
const movieStore = configureStore({
    reducer:{
        // state for mangement 
        movieReducer: movieSlice,
        bookingReducer : bookingSlice

    }
})

export default movieStore