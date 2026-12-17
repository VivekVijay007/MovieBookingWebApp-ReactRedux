
import { createSlice } from '@reduxjs/toolkit'

const bookingSlice = createSlice({
  name: 'booking',

  initialState: {
    myBookings: []
  },

  reducers: {

    addBooking: (state, action) => {

      const exists = state.myBookings.find(
        booking => booking.bookingId === action.payload.bookingId
      )

      if (!exists) {
        state.myBookings.push(action.payload)
      }

    },

    removeBooking: (state, action) => {
      state.myBookings = state.myBookings.filter(
        booking => booking.bookingId !== action.payload
      )
    },

    clearBookings: (state) => {
      state.myBookings = []
    }

  }
})

export const {
  addBooking,
  removeBooking,
  clearBookings
} = bookingSlice.actions

export default bookingSlice.reducer
