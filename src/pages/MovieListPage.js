import React, {useState, useEffect} from 'react'
import {API_KEY, BASE_URL} from '../config'
import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'
import './MovieListPage.css'

const MovieListPage = ({endpoint, title}) => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setPage(1)
  }, [endpoint])

  useEffect(() => {
    let isMounted = true

    const fetchMovies = async () => {
      setLoading(true)
      setError('')
      try {
        const response = await fetch(
          `${BASE_URL}/movie/${endpoint}?api_key=${API_KEY}&language=en-US&page=${page}`,
        )
        if (!response.ok) {
          throw new Error('Failed to fetch movies. Verify your TMDB API Key.')
        }
        const data = await response.json()
        if (isMounted) {
          setMovies(data.results || [])
          setTotalPages(data.total_pages || 1)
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

    fetchMovies()
    window.scrollTo({top: 0, behavior: 'smooth'})

    return () => {
      isMounted = false
    }
  }, [endpoint, page])

  return (
    <main className="page-container">
      <h1 className="page-heading">{title}</h1>

      {loading && <p className="status-message">Loading movies...</p>}
      {error && <p className="status-message error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="movies-grid">
            {movies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={newPage => setPage(newPage)}
          />
        </>
      )}
    </main>
  )
}

export default MovieListPage