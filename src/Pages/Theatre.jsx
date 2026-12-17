
import React from 'react'
import TheatreCard from '../Components/TheatreCard'


function Theatre() {
  return (
    <div className="container my-5">

      <h2 className="fw-bold">Select Theatre</h2>
      <p className="text-muted">Movie Title | Select your preferred theatre</p>

      <div className="row my-4">
        <div className="col-md-4">
          <input type="date" className="form-control" />
        </div>
      </div>

      <TheatreCard />
      <TheatreCard />
      <TheatreCard />

    </div>
  )
}

export default Theatre
