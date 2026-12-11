import React, { useState, useEffect } from 'react';
import './App.css';

// Replace with your actual TMDB API key
const API_KEY = 'YOUR_TMDB_API_KEY';
const BASE_URL = 'https://api.themoviedb.org/3';

const getPopularMoviesURL = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=`;
const topRatedMoviesURL = `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=`;
const upcomingMoviesURL = `${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=en-US&page=`;
const searchMoviesURL = `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=`;

const App = () => {
  const [activeTab, setActiveTab] = useState('Popular'); // 'Popular' | 'Top Rated' | 'Upcoming' | 'Search'
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Trigger initial requests on page open as specified in test cases
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [popRes] = await Promise.all([
          fetch(`${getPopularMoviesURL}1`),
          fetch(`${topRatedMoviesURL}1`),
          fetch(`${upcomingMoviesURL}1`),
        ]);
        if (popRes.ok) {
          const popData = await popRes.json();
          setMovies(popData.results || []);
        }
      } catch (error) {
        console.error('Error fetching initial movies:', error);
      }
    };

    fetchInitialData();
  }, []);

  // Fetch movies whenever activeTab, page, or searchQuery changes
  const fetchMoviesByCategory = async (category, pageNum, query = '') => {
    let url = '';
    if (category === 'Popular') {
      url = `${getPopularMoviesURL}${pageNum}`;
    } else if (category === 'Top Rated') {
      url = `${topRatedMoviesURL}${pageNum}`;
    } else if (category === 'Upcoming') {
      url = `${upcomingMoviesURL}${pageNum}`;
    } else if (category === 'Search') {
      url = `${searchMoviesURL}${encodeURIComponent(query)}&page=${pageNum}`;
    }

    try {
      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        setMovies(data.results || []);
      }
    } catch (error) {
      console.error('Error fetching movies:', error);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setPage(1);
    setSelectedMovie(null);
    fetchMoviesByCategory(tab, 1);
  };

  const handleNextPage = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchMoviesByCategory(activeTab, nextPage, searchQuery);
  };

  const handlePrevPage = () => {
    if (page === 1) {
      return; // Do not make an HTTP GET request when page is 1
    }
    const prevPage = page - 1;
    setPage(prevPage);
    fetchMoviesByCategory(activeTab, prevPage, searchQuery);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    setActiveTab('Search');
    setPage(1);
    setSearchQuery(searchInput);
    setSelectedMovie(null);
    fetchMoviesByCategory('Search', 1, searchInput);
  };

  const getImageUrl = (posterPath) => {
    if (!posterPath) return '';
    return posterPath.startsWith('http')
      ? posterPath
      : `https://image.tmdb.org/t/p/w500${posterPath}`;
  };

  return (
    <div className="app-container">
      {/* Navigation Header */}
      <header className="navbar">
        <h1 className="logo" onClick={() => handleTabChange('Popular')}>
          movieDB
        </h1>

        <nav className="nav-links">
          <h2
            className={`nav-item ${activeTab === 'Popular' ? 'active' : ''}`}
            onClick={() => handleTabChange('Popular')}
          >
            Popular
          </h2>
          <h2
            className={`nav-item ${activeTab === 'Top Rated' ? 'active' : ''}`}
            onClick={() => handleTabChange('Top Rated')}
          >
            Top Rated
          </h2>
          <h2
            className={`nav-item ${activeTab === 'Upcoming' ? 'active' : ''}`}
            onClick={() => handleTabChange('Upcoming')}
          >
            Upcoming
          </h2>
        </nav>

        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Search movies..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">
            Search
          </button>
        </form>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {selectedMovie ? (
          <div className="movie-details">
            <button
              type="button"
              className="back-btn"
              onClick={() => setSelectedMovie(null)}
            >
              Back
            </button>
            <img
              src={getImageUrl(selectedMovie.poster_path)}
              alt={selectedMovie.title}
              className="details-poster"
            />
            <h3>{selectedMovie.title}</h3>
            <p>{selectedMovie.vote_average}</p>
            <p>{selectedMovie.overview}</p>
          </div>
        ) : (
          <>
            <ul className="movies-grid">
              {movies.map((movie) => (
                <li key={movie.id} className="movie-card">
                  <img
                    src={getImageUrl(movie.poster_path)}
                    alt={movie.title}
                    className="movie-poster"
                  />
                  <h3 className="movie-title">{movie.title}</h3>
                  <p className="movie-rating">{movie.vote_average}</p>
                  <button
                    type="button"
                    className="details-btn"
                    onClick={() => setSelectedMovie(movie)}
                  >
                    View Details
                  </button>
                </li>
              ))}
            </ul>

            {/* Pagination Controls */}
            <div className="pagination">
              <button
                type="button"
                onClick={handlePrevPage}
                className="page-btn"
              >
                Prev
              </button>
              <p className="page-number">{page}</p>
              <button
                type="button"
                onClick={handleNextPage}
                className="page-btn"
              >
                Next
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default App;