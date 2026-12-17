

import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addBooking } from '../Redux/slices/bookingSlice'
import jsPDF from 'jspdf'
import QRCode from 'qrcode'

function BookingConfirmation() {

  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  // Receive Booking Details
  const booking = location.state

  const movie = booking?.movie
  const seats = booking?.seats || []
  const totalAmount = booking?.totalAmount || 0

  // Generate Booking ID Once
  const [bookingId] = useState(
    () => booking?.bookingId || `CB${Date.now().toString().slice(-10)}`
  )

  // Save Booking to Redux
  useEffect(() => {

    if (movie && seats.length > 0) {

      dispatch(addBooking({
        bookingId,
        movie,
        seats,
        totalAmount,
        theatre: 'Aries Plex, Trivandrum',
        date: '17 December 2026',
        showtime: '6:00 PM'
      }))

    }

  }, [dispatch, bookingId, movie, seats, totalAmount])

  // Booking Details Not Found
  if (!movie || seats.length === 0) {
    return (
      <div className="container text-center my-5">

        <div className="card shadow-sm p-5">

          <h3 className="fw-bold">
            Booking Details Not Found!
          </h3>

          <p className="text-muted">
            Please select a movie and seats before booking.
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

  // Download Ticket PDF
  const downloadTicket = async () => {

    try {

      const doc = new jsPDF()

      // QR Code Data
      const qrData = JSON.stringify({
        bookingId: bookingId,
        movie: movie.name,
        seats: seats,
        amount: totalAmount
      })

      // Generate QR Code
      const qrImage = await QRCode.toDataURL(qrData, {
        width: 300,
        margin: 2,
        errorCorrectionLevel: 'H'
      })

      // PDF Heading
      doc.setFontSize(22)
      doc.setTextColor(0, 150, 80)

      doc.text('BOOKING CONFIRMED', 105, 25, {
        align: 'center'
      })

      doc.setFontSize(12)
      doc.setTextColor(0, 0, 0)

      doc.text('YOUR MOVIE TICKET', 105, 35, {
        align: 'center'
      })

      doc.line(20, 42, 190, 42)

      // Movie Details
      doc.setFontSize(16)
      doc.setFont('helvetica', 'bold')

      const movieName = doc.splitTextToSize(movie.name, 165)
      doc.text(movieName, 20, 55)

      doc.setFont('helvetica', 'normal')
      doc.setFontSize(12)

      doc.text('Date: 17 December 2026', 20, 85)
      doc.text('Showtime: 6:00 PM', 20, 95)

      doc.text(
        `Certificate: ${movie.certificate || 'N/A'}`,
        20,
        105
      )

      doc.text(
        `Genre: ${movie.genre || 'N/A'}`,
        20,
        115
      )

      doc.line(20, 123, 190, 123)

      // Seat Details
      doc.setFontSize(14)
      doc.setFont('helvetica', 'bold')

      doc.text('SELECTED SEATS', 20, 137)

      doc.setFont('helvetica', 'normal')
      doc.setFontSize(12)

      const seatText = seats.join(', ')
      const seatLines = doc.splitTextToSize(seatText, 100)

      doc.text(seatLines, 20, 148)

      doc.text(`Total Tickets: ${seats.length}`, 20, 165)

      // Amount
      doc.setFontSize(16)
      doc.setTextColor(220, 53, 69)

      doc.text(
        `Total Amount: Rs. ${totalAmount}`,
        20,
        180
      )

      doc.setTextColor(0, 0, 0)

      // Booking ID
      doc.setFontSize(12)
      doc.text('BOOKING ID', 20, 198)

      doc.setFontSize(14)
      doc.setFont('helvetica', 'bold')

      doc.text(bookingId, 20, 208)

      // QR Code
      doc.addImage(
        qrImage,
        'PNG',
        135,
        170,
        45,
        45
      )

      doc.setFont('helvetica', 'normal')
      doc.setFontSize(9)

      doc.text('SCAN TICKET QR', 157.5, 220, {
        align: 'center'
      })

      // Footer
      doc.line(20, 230, 190, 230)

      doc.setFontSize(11)

      doc.text(
        'Thank you for booking with us!',
        105,
        242,
        { align: 'center' }
      )

      // Download PDF
      const fileName = movie.name
        .replace(/[^a-z0-9]/gi, '_')

      doc.save(`${fileName}_Ticket.pdf`)

    } catch (error) {

      console.error('PDF Download Error:', error)

      alert('Unable to download ticket. Please try again.')

    }

  }

  return (
    <div className="container my-5">

      <div className="row justify-content-center">

        <div className="col-md-7">

          <div className="card shadow text-center p-4 p-md-5">

            {/* Success Icon */}
            <div className="text-success display-1">
              ✓
            </div>

            <h2 className="fw-bold text-success">
              Booking Confirmed!
            </h2>

            <p className="text-muted">
              Your movie tickets have been booked successfully.
            </p>

            <hr />

            {/* Movie Details */}
            <div className="d-flex justify-content-center align-items-center gap-3 mb-3">

              <img
                src={movie.image || 'https://placehold.co/300x400'}
                alt={movie.name}
                className="rounded"
                style={{
                  width: '110px',
                  height: '140px',
                  objectFit: 'cover'
                }}
              />

              <div className="text-start">

                <h4 className="fw-bold">
                  {movie.name}
                </h4>

                <p className="text-muted mb-1">
                  {movie.certificate} | {movie.genre}
                </p>

                <p className="mb-1">
                  Languages: {movie.languages?.join(', ')}
                </p>

                <p className="mb-0">
                  Rating: ⭐ {movie.rating ?? 'Not rated'}
                </p>

              </div>

            </div>

            <hr />

            {/* Theatre Details */}
            <p>
              <strong>Theatre:</strong> Aries Plex, Trivandrum
            </p>

            <p>
              <strong>Date:</strong> 17 December 2026
            </p>

            <p>
              <strong>Showtime:</strong> 6:00 PM
            </p>

            {/* Selected Seats */}
            <h6 className="fw-bold">
              Selected Seats ({seats.length})
            </h6>

            <div className="d-flex justify-content-center flex-wrap gap-2 mb-3">

              {seats.map(seat => (

                <span
                  key={seat}
                  className="badge bg-success p-2"
                >
                  {seat}
                </span>

              ))}

            </div>

            {/* Total Amount */}
            <h3 className="text-danger fw-bold">
              ₹{totalAmount}
            </h3>

            <hr />

            {/* Booking ID */}
            <div className="bg-light rounded p-3 my-3">

              <h6>Booking ID</h6>

              <h4 className="fw-bold">
                {bookingId}
              </h4>

            </div>

            {/* Download Ticket */}
            <button
              className="btn btn-danger w-100"
              onClick={downloadTicket}
            >
              <i className="bi bi-download me-2"></i>
              Download Ticket PDF
            </button>

            {/* My Bookings */}
            <button
              className="btn btn-outline-danger w-100 mt-3"
              onClick={() => navigate('/my-bookings')}
            >
              My Bookings
            </button>

            {/* Back to Home */}
            <button
              className="btn btn-outline-secondary w-100 mt-3"
              onClick={() => navigate('/')}
            >
              Back to Home
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

 


export default BookingConfirmation
