
import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

function SeatSelection() {

  const navigate = useNavigate()
  const location = useLocation()
  const movie = location.state?.movie


  const [selectedSeats, setSelectedSeats] = useState([])

  const regularPrice = 150
  const premiumPrice = 225
  const premiumRows = ['A', 'B', 'C']

  const rows = ['I', 'H', 'G', 'F', 'E', 'D', 'C', 'B', 'A']

  const handleSeatClick = (seatId) => {
    setSelectedSeats(prev =>
      prev.includes(seatId)
        ? prev.filter(seat => seat !== seatId)
        : [...prev, seatId]
    )
  }

  const totalAmount = selectedSeats.reduce((total, seat) => {
    const row = seat.charAt(0)
    return total + (
      premiumRows.includes(row)
        ? premiumPrice
        : regularPrice
    )
  }, 0)

  const Seat = ({ number, row }) => {
    const seatId = `${row}${String(number).padStart(2, '0')}`
    const isSelected = selectedSeats.includes(seatId)
    const isPremium = premiumRows.includes(row)

    return (
      <button
        onClick={() => handleSeatClick(seatId)}
        className={`btn btn-sm ${isSelected
          ? 'btn-danger'
          : isPremium
            ? 'btn-outline-primary'
            : 'btn-outline-success'
          }`}
        style={{
          width: '30px',
          height: '27px',
          padding: '0',
          fontSize: '10px'
        }}
      >
        {number.toString().padStart(2, '0')}
      </button>
    )
  }

  if (!movie) {
    return (
      <div className="container text-center mt-5">
        <h4>Movie details not found!</h4>
      </div>
    )
  }

  return (
    <div
      className="container-fluid px-3 py-2"
      style={{ minHeight: '100vh' }}
    >

      {/* Movie Details */}
      <div className="d-flex align-items-center justify-content-between mb-2">

        <div className="d-flex align-items-center gap-3">

          <img
            src={movie.image || 'https://placehold.co/300x400'}
            alt={movie.name}
            style={{
              width: '55px',
              height: '65px',
              objectFit: 'cover'
            }}
            className="rounded"
          />

          <div>
            <h5 className="fw-bold mb-1">{movie.name}</h5>
            <small className="text-muted">
              {movie.certificate} | {movie.genre} | {movie.languages?.join(', ')}
            </small>
          </div>

        </div>

        <div className="text-end">
          <small className="text-muted">Theatre Name</small>
          <h6 className="mb-0">6:00 PM</h6>
        </div>

      </div>

      <hr className="my-2" />

      {/* Seat Categories */}
      <div className="d-flex justify-content-center gap-5 mb-2">

        <div className="text-center">
          <small className="fw-bold text-primary">PREMIUM ₹225</small>
          <div className="text-muted" style={{ fontSize: '11px' }}>
            Rows A, B, C
          </div>
        </div>

        <div className="text-center">
          <small className="fw-bold text-success">REGULAR ₹150</small>
          <div className="text-muted" style={{ fontSize: '11px' }}>
            Rows D, E, F, G, H, I
          </div>
        </div>

      </div>

      {/* Screen */}
      <div className="text-center mb-3">
        <div
          className="bg-secondary text-white rounded mx-auto py-1"
          style={{ maxWidth: '400px', fontSize: '12px' }}
        >
          SCREEN THIS WAY
        </div>
      </div>

      {/* Seat Layout */}
      <div className="d-flex flex-column align-items-center gap-1">

        {rows.map(row => (

          <div
            key={row}
            className="d-flex align-items-center gap-2"
          >

            <strong
              className="text-center"
              style={{ width: '18px', fontSize: '12px' }}
            >
              {row}
            </strong>

            {/* Left Seats */}
            <div className="d-flex gap-1">
              {Array.from({ length: 10 }, (_, index) => (
                <Seat
                  key={`${row}${index + 1}`}
                  number={index + 1}
                  row={row}
                />
              ))}
            </div>

            {/* Aisle */}
            <div style={{ width: '35px' }}></div>

            {/* Right Seats */}
            <div className="d-flex gap-1">
              {Array.from({ length: 11 }, (_, index) => (
                <Seat
                  key={`${row}${index + 11}`}
                  number={index + 11}
                  row={row}
                />
              ))}
            </div>

          </div>

        ))}

      </div>

      {/* Legend */}
      <div className="d-flex justify-content-center gap-4 mt-3 flex-wrap">

        <small>🟩 Regular</small>
        <small>🟦 Premium</small>
        <small>🟥 Selected</small>
        <small>⬛ Booked</small>

      </div>

      {/* Booking Summary */}
      <div className="card shadow-sm mt-3 p-2">

        <div className="row align-items-center">

          <div className="col-md-5">
            <small className="text-muted">Selected Seats</small>
            <div className="fw-bold">
              {selectedSeats.length} Seats
            </div>
            <small className="text-muted">
              {selectedSeats.length > 0
                ? selectedSeats.join(', ')
                : 'No seats selected'}
            </small>
          </div>

          <div className="col-md-3">
            <small className="text-muted">Total Amount</small>
            <h5 className="text-danger fw-bold mb-0">
              ₹{totalAmount}
            </h5>
          </div>

          <div className="col-md-4 text-md-end mt-2 mt-md-0">
            <Link
              to="/payment"
              state={{
                movie: movie,
                seats: selectedSeats,
                totalAmount: totalAmount
              }}
              className={`btn btn-danger px-4 ${selectedSeats.length === 0 ? 'disabled' : ''
                }`}
              onClick={(e) => {
                if (selectedSeats.length === 0) {
                  e.preventDefault()
                }
              }}
            >
              Continue
            </Link>
          </div>

        </div>

      </div>

    </div>
  )
}

export default SeatSelection
