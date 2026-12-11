import React, {useState, useEffect} from 'react'
import {useLocation, Redirect} from 'react-router-dom'
import {API_KEY, BASE_URL} from '../config'
import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'
import './MovieListPage.css'

const SearchedMoviesPage = () => {
  const {search} = useLocation()
  const query = new URLSearchParams(search).get('query') || ''

  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setPage(1)
  }, [query])

  useEffect(() => {
    if (!query.trim()) return

    let isMounted = true

    const fetchSearchedMovies = async () => {
      setLoading(true)
      setError('')
      try {
        const response = await fetch(
          `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(
            query,
          )}&page=${page}`,
        )
        if (!response.ok) {
          throw new Error('Failed to search movies.')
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

    fetchSearchedMovies()
    window.scrollTo({top: 0, behavior: 'smooth'})

    return () => {
      isMounted = false
    }
  }, [query, page])

  if (!query.trim()) {
    return <Redirect to="/" />
  }

  return (
    <main className="page-container">
      <h1 className="page-heading">Search Results for &ldquo;{query}&rdquo;</h1>

      {loading && <p className="status-message">Searching...</p>}
      {error && <p className="status-message error">{error}</p>}

      {!loading && !error && movies.length === 0 && (
        <p className="status-message">
          No movies found matching &ldquo;{query}&rdquo;.
        </p>
      )}

      {!loading && !error && movies.length > 0 && (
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

export default SearchedMoviesPage