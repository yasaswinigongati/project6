import React, {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import {
  API_KEY,
  BASE_URL,
  IMAGE_BASE_URL,
  BACKDROP_BASE_URL,
  PLACEHOLDER_IMG,
} from '../config'
import './MovieDetailsPage.css'

const MovieDetailsPage = () => {
  const {id} = useParams()
  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    const fetchMovieData = async () => {
      setLoading(true)
      setError('')
      try {
        const [movieRes, creditsRes] = await Promise.all([
          fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`),
          fetch(
            `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}&language=en-US`,
          ),
        ])

        if (!movieRes.ok || !creditsRes.ok) {
          throw new Error('Failed to load movie details.')
        }

        const movieData = await movieRes.json()
        const creditsData = await creditsRes.json()

        if (isMounted) {
          setMovie(movieData)
          setCast(creditsData.cast || [])
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message)
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchMovieData()
    window.scrollTo({top: 0, behavior: 'smooth'})

    return () => {
      isMounted = false
    }
  }, [id])

  if (loading) return <p className='status-message'>Loading movie details...</p>
  if (error) return <p className='status-message error'>{error}</p>
  if (!movie) return null

  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : PLACEHOLDER_IMG
  const backdropUrl = movie.backdrop_path
    ? `${BACKDROP_BASE_URL}${movie.backdrop_path}`
    : ''
  const genres = movie.genres ? movie.genres.map(g => g.name).join(', ') : 'N/A'

  return (
    <main className='details-page'>
      <section
        className='movie-details-banner'
        style={
          backdropUrl
            ? {
                backgroundImage: `linear-gradient(to right, rgba(13, 17, 23, 0.95) 35%, rgba(13, 17, 23, 0.75)), url(${backdropUrl})`,
              }
            : undefined
        }
      >
        <div className='movie-details-content'>
          <img src={posterUrl} alt={movie.title} className='details-poster' />

          <div className='details-info'>
            <h1 className='details-title'>{movie.title}</h1>

            <p className='details-rating'>
              Rating:{' '}
              <span>
                {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
              </span>
            </p>

            <div className='details-meta'>
              <span className='runtime-badge'>
                {movie.runtime ? `${movie.runtime} min` : 'N/A'}
              </span>
              <span className='genres-text'>{genres}</span>
            </div>

            <p className='release-date'>
              Release Date: <strong>{movie.release_date || 'N/A'}</strong>
            </p>

            <div className='overview-block'>
              <h3>Overview</h3>
              <p>{movie.overview || 'No overview available.'}</p>
            </div>
          </div>
        </div>
      </section>

      <section className='cast-section'>
        <h2 className='section-heading'>Cast</h2>
        {cast.length === 0 ? (
          <p className='status-message'>No cast information available.</p>
        ) : (
          <div className='cast-grid'>
            {cast.map(member => (
              <div
                key={member.cast_id || `${member.id}-${member.character}`}
                className='cast-card'
              >
                <img
                  src={
                    member.profile_path
                      ? `${IMAGE_BASE_URL}${member.profile_path}`
                      : PLACEHOLDER_IMG
                  }
                  alt={member.original_name || member.name}
                  className='cast-image'
                  loading='lazy'
                />
                <div className='cast-info'>
                  <h4 className='cast-original-name'>
                    {member.original_name || member.name}
                  </h4>
                  <p className='cast-character'>
                    Character: {member.character || 'N/A'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default MovieDetailsPage
