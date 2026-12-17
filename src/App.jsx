
import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Header from './Components/Header'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import MovieDetails from './Pages/MovieDetails'
import Theatre from './Pages/Theatre'
import SeatSelection from './Pages/SeatSelection'
import Payment from './Pages/Payment'
import MyBookings from './Pages/MyBookings'
import BookingConfirmation from './Pages/BookingConfirmation'

function App() {
  return (

    <>

      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie-details" element={<MovieDetails />} />
        <Route path="/theatres" element={<Theatre />} />
        <Route path="/seats/:id" element={<SeatSelection />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/confirmation" element={<BookingConfirmation />} />
      </Routes>

      <Footer />


    </>
  )
}

export default App
