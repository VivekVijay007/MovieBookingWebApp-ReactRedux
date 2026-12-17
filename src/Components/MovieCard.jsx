
import React from 'react'

function MovieCard() {
  return (
    <div className="card shadow-sm h-100">

      <img
        src="https://placehold.co/300x400"
        className="card-img-top"
        alt="Movie"
        style={{ height: '280px', objectFit: 'cover' }}
      />

      <div className="card-body">
        <h5 className="card-title fw-bold">Movie Title</h5>
        <p className="text-muted mb-2">Action | English</p>
        <p>Rating: ⭐ 8.5/10</p>

        <button className="btn btn-danger w-100">
          Book Tickets
        </button>
      </div>

    </div>
  )
}

export default MovieCard
