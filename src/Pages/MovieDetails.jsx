
import React from 'react'

function MovieDetails() {
  return (
    <div className="container my-5">
      <div className="row align-items-center g-4">

        <div className="col-md-4">
          <img
            src="https://placehold.co/400x550"
            className="img-fluid rounded shadow"
            alt="Movie poster"
          />
        </div>

        <div className="col-md-8">
          <h1 className="fw-bold">Movie Title</h1>

          <p className="text-muted">Action | Adventure | English</p>

          <h5>⭐ 8.5/10</h5>

          <p>Duration: 2h 30m</p>
          <p>Release Date: 15 December 2026</p>

          <h5>About Movie</h5>
          <p>
            An exciting movie filled with adventure, action
            and unforgettable moments.
          </p>

          <h5>Cast</h5>
          <p>Actor 1, Actor 2, Actor 3</p>

          <button className="btn btn-danger px-5 mt-3">
            Book Tickets
          </button>
        </div>

      </div>
    </div>
  )
}

export default MovieDetails
