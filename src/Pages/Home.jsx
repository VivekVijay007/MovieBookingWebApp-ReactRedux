
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllMovies, searchMovies } from '../Redux/slices/movieSlice'
import { Link } from 'react-router-dom'

function Home() {

  const { loading, allMovies, error } = useSelector(
    state => state.movieReducer
  )

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getAllMovies())
  }, [dispatch])

  return (
    <div>

      {/* Hero Section */}
      <div className="bg-dark text-white text-center py-5">
        <h1 className="fw-bold">Book Your Movie Tickets</h1>
        <p>Discover movies and book your favourite seats.</p>

        <div className="container mt-4">
          <div className="row justify-content-center">
            <div className="col-md-5">
              <input

                onChange={(e) => dispatch(searchMovies(e.target.value))}
                type="text"
                className="form-control"
                placeholder="Search movies..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Now Showing */}
      <div className="container my-5">

        <h2 className="fw-bold mb-4">Now Showing</h2>

        {loading && <h5>Loading movies...</h5>}

        {error && <p className="text-danger">{error}</p>}

        <div className="row g-4">

          {!loading && allMovies.map(movie => (

            <div className="col-md-3 col-sm-6" key={movie.id}>

              <div className="card shadow-sm h-100">

                <img
                  src={movie.image || 'https://placehold.co/300x400'}
                  className="card-img-top"
                  alt={movie.name}
                  style={{
                    height: '280px',
                    objectFit: "fill"
                  }}
                />

                <div className="card-body">

                  <h5 className="card-title fw-bold">
                    {movie.name}
                  </h5>

                  <p className="text-muted mb-2">
                    {movie.certificate}
                  </p>

                  <p>
                    {movie.languages?.join(', ')}
                  </p>

                  <p>
                    Rating: ⭐ {movie.rating ?? 'Not rated'}
                  </p>

                  <small className="text-muted">
                    {movie.votes}
                  </small>

                  <Link
                    to={`/seats/${movie.id}`}
                    state={{ movie: movie }}
                    className="btn btn-danger w-100 mt-3"
                  >
                    Book Tickets
                  </Link>

                </div>

              </div>

            </div>

          ))}

        </div>

        {!loading && allMovies.length === 0 && !error && (
          <p>No movies available.</p>
        )}

      </div>

    </div>
  )
}

export default Home

