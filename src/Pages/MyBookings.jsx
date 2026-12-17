
import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeBooking } from '../Redux/slices/bookingSlice'

function MyBookings() {

  const dispatch = useDispatch()

  const { myBookings } = useSelector(state => state.bookingReducer)

  return (
    <div className="container my-5">

      {/* Heading */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">My Bookings</h2>
          <p className="text-muted mb-0">
            Manage your movie ticket bookings
          </p>
        </div>

        <span className="badge bg-danger fs-6">
          {myBookings.length} Bookings
        </span>
      </div>

      {/* No Bookings */}
      {myBookings.length === 0 ? (

        <div className="card shadow-sm text-center p-5">

          <h4>No Bookings Found</h4>

          <p className="text-muted">
            You haven't booked any movies yet.
          </p>

        </div>

      ) : (

        myBookings.map(booking => (

          <div
            className="card shadow-sm mb-4 overflow-hidden"
            key={booking.bookingId}
          >

            <div className="row g-0">

              {/* Movie Poster */}
              <div className="col-md-3">

                <img
                  src={
                    booking.movie.image ||
                    'https://placehold.co/300x400'
                  }
                  className="img-fluid h-100 w-100"
                  style={{
                    objectFit: 'cover',
                    minHeight: '260px'
                  }}
                  alt={booking.movie.name}
                />

              </div>

              {/* Booking Details */}
              <div className="col-md-9">

                <div className="card-body p-4">

                  <div className="d-flex justify-content-between align-items-start flex-wrap">

                    <div>
                      <h4 className="fw-bold">
                        {booking.movie.name}
                      </h4>

                      <p className="text-muted mb-3">
                        {booking.movie.certificate} | {booking.movie.genre}
                      </p>
                    </div>

                    <span className="badge bg-success">
                      Confirmed
                    </span>

                  </div>

                  <hr />

                  {/* Theatre Details */}
                  <div className="row">

                    <div className="col-md-6">

                      <p className="mb-2">
                        <strong>Theatre:</strong> {booking.theatre}
                      </p>

                      <p className="mb-2">
                        <strong>Date:</strong> {booking.date}
                      </p>

                      <p className="mb-2">
                        <strong>Showtime:</strong> {booking.showtime}
                      </p>

                    </div>

                    <div className="col-md-6">

                      <p className="mb-2">
                        <strong>Tickets:</strong> {booking.seats.length}
                      </p>

                      <p className="mb-2">
                        <strong>Seats:</strong> {booking.seats.join(', ')}
                      </p>

                      <p className="mb-2">
                        <strong>Booking ID:</strong> {booking.bookingId}
                      </p>

                    </div>

                  </div>

                  <hr />

                  {/* Amount and Actions */}
                  <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

                    <div>
                      <small className="text-muted">
                        Total Amount
                      </small>

                      <h4 className="text-danger fw-bold mb-0">
                        ₹{booking.totalAmount}
                      </h4>
                    </div>

                    <button
                      className="btn btn-outline-danger"
                      onClick={() => {
                        if (window.confirm('Remove this booking from your list?')) {
                          dispatch(removeBooking(booking.bookingId))
                        }
                      }}
                    >
                      Remove Booking
                    </button>

                  </div>

                </div>

              </div>

            </div>

          </div>

        ))

      )}

    </div>
  )
}

export default MyBookings
