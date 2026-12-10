import React from 'react'
import {BrowserRouter as Router, Switch, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import MovieListPage from './pages/MovieListPage'
import MovieDetailsPage from './pages/MovieDetailsPage'
import SearchedMoviesPage from './pages/SearchedMoviesPage'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Switch>
          <Route
            exact
            path="/"
            render={() => (
              <MovieListPage endpoint="popular" title="Popular Movies" />
            )}
          />
          <Route
            exact
            path="/top-rated"
            render={() => (
              <MovieListPage endpoint="top_rated" title="Top Rated Movies" />
            )}
          />
          <Route
            exact
            path="/upcoming"
            render={() => (
              <MovieListPage endpoint="upcoming" title="Upcoming Movies" />
            )}
          />
          <Route exact path="/movie/:id" component={MovieDetailsPage} />
          <Route exact path="/search" component={SearchedMoviesPage} />
        </Switch>
      </div>
    </Router>
  )
}

export default App