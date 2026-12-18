
import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

function Payment() {

  const location = useLocation()
  const navigate = useNavigate()

  // Get Booking Details
  const booking = location.state

  const movie = booking?.movie
  const seats = booking?.seats || []
  const totalAmount = booking?.totalAmount || 0

  const [upiId, setUpiId] = useState('')

  // Check Booking Details
  if (!movie) {
    return (
      <div className="container text-center my-5">
        <div className="card shadow-sm p-5">
          <h3 className="fw-bold">Booking Details Not Found!</h3>

          <p className="text-muted">
            Please select a movie and seats before making payment.
          </p>

          <button
            className="btn btn-danger mt-3"
            onClick={() => navigate('/')}
          >
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  // Validate Payment Details
  const validatePayment = () => {

    if (seats.length === 0) {
      alert('No seats selected')
      return false
    }

    if (!upiId.trim()) {
      alert('Please enter your UPI ID')
      return false
    }

    const upiPattern = /^[\w.-]+@[\w.-]+$/

    if (!upiPattern.test(upiId.trim())) {
      alert('Please enter a valid UPI ID')
      return false
    }

    return true
  }

  return (
    <div className="container my-4">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card shadow p-4">

            <h3 className="fw-bold mb-4 text-center">
              Payment Details
            </h3>

            {/* Booking Summary */}
            <h5 className="fw-bold">
              Booking Summary
            </h5>

            <div className="d-flex gap-3 align-items-center my-3">

              <img
                src={movie.image || 'https://placehold.co/300x400'}
                alt={movie.name}
                className="rounded"
                style={{
                  width: '100px',
                  height: '130px',
                  objectFit: 'cover'
                }}
              />

              <div>

                <h5 className="fw-bold">
                  {movie.name}
                </h5>

                <p className="text-muted mb-1">
                  {movie.certificate} | {movie.genre}
                </p>

                <p className="mb-1">
                  Languages: {movie.languages?.join(', ')}
                </p>

              </div>

            </div>

            <hr />

            {/* Theatre Details */}
            <p className="mb-2">
              <strong>Theatre:</strong> Aries Plex, Trivandrum
            </p>

            {/* Selected Seats */}
            <h6 className="fw-bold mt-2">
              Selected Seats ({seats.length})
            </h6>

            <div className="d-flex flex-wrap gap-2 mb-3">

              {seats.map(seat => (
                <span
                  key={seat}
                  className="badge bg-success p-2"
                >
                  {seat}
                </span>
              ))}

            </div>

            <hr />

            {/* Total Amount */}
            <h4 className="text-danger text-center mb-4">
              Total Amount: ₹{totalAmount}
            </h4>

            {/* UPI Payment */}
            <h5 className="fw-bold text-center mb-3">
              UPI Payment
            </h5>

            <div className="text-center">

              <img
                src="./src/assets/Screenshot 2026-12-18 165107.png"
                alt="UPI QR Code Placeholder"
                className="img-fluid border rounded p-2"
                style={{
                  width: '220px',
                  height: '220px'
                }}
              />

              <p className="text-muted mt-2">
                Scan using any UPI app
              </p>

            </div>

            <hr />

            {/* UPI ID */}
            <label className="form-label fw-semibold">
              Enter Your UPI ID
            </label>

            <input
              type="text"
              className="form-control"
              placeholder="example@upi"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
            />

            {/* Pay Button - Link */}
            <Link
              to="/confirmation"
              state={{
                movie: movie,
                seats: seats,
                totalAmount: totalAmount
              }}
              className="btn btn-danger w-100 mt-4"
              onClick={(e) => {
                if (!validatePayment()) {
                  e.preventDefault()
                }
              }}
            >
              Pay Now ₹{totalAmount}
            </Link>

            <p className="text-muted text-center mt-3 mb-0">
              Secure UPI Payment
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Payment
