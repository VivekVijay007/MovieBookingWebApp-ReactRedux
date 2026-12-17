
import React from 'react'

function TheatreCard() {
  return (
    <div className="card shadow-sm mb-3">
      <div className="card-body">

        <h5 className="fw-bold">Aries Plex</h5>
        <p className="text-muted">Trivandrum, Kerala</p>

        <p>
          <span className="badge bg-success">Available</span>
        </p>

        <div className="d-flex flex-wrap gap-2">
          <button className="btn btn-outline-danger">10:00 AM</button>
          <button className="btn btn-outline-danger">1:30 PM</button>
          <button className="btn btn-outline-danger">6:00 PM</button>
          <button className="btn btn-outline-danger">9:30 PM</button>
        </div>

      </div>
    </div>
  )
}

export default TheatreCard
