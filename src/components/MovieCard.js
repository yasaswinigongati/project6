import React from 'react'
import {useHistory} from 'react-router-dom'
import {IMAGE_BASE_URL, PLACEHOLDER_IMG} from '../config'
import './MovieCard.css'

const MovieCard = ({movie}) => {
  const {id, title, poster_path, vote_average} = movie
  const history = useHistory()
  const posterUrl = poster_path
    ? `${IMAGE_BASE_URL}${poster_path}`
    : PLACEHOLDER_IMG

  return (
    <div className="movie-card">
      <img
        src={posterUrl}
        alt={title}
        className="movie-poster"
        loading="lazy"
      />
      <div className="movie-card-body">
        <h3 className="movie-title" title={title}>
          {title}
        </h3>
        <p className="movie-rating">
          Rating: <span>{vote_average ? vote_average.toFixed(1) : 'N/A'}</span>
        </p>
        <button
          type="button"
          className="view-details-btn"
          onClick={() => history.push(`/movie/${id}`)}
        >
          View Details
        </button>
      </div>
    </div>
  )
}

export default MovieCard