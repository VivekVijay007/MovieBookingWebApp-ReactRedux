
import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 py-4">
      <div className="container">
        <div className="row">

          <div className="col-md-4">
            <h3 className="text-danger fw-bold">CineBook</h3>
            <p>Book your favourite movies and enjoy the best cinema experience.</p>
          </div>

          <div className="col-md-4">
            <h5>Quick Links</h5>
            <div className="d-flex flex-column gap-3">
              <Link to="/" className="text-decoration-none text-white">Home</Link>
              <Link to="/movies" className="text-decoration-none text-white">Movies</Link>
              <Link to="/my-bookings" className="text-decoration-none text-white">My Bookings</Link>
            </div>

          </div>

          <div className="col-md-4">
            <h5>Contact Us</h5>
            <p>Email: support@cinebook.com</p>
            <p>Phone: +91 9876543210</p>
          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          © 2026 CineBook. All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
