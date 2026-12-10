import React, { useState } from 'react';
import { NavLink, Link, useHistory } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const history = useHistory();

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmedQuery = searchQuery.trim();
    if (trimmedQuery) {
      history.push(`/search?query=${encodeURIComponent(trimmedQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <h1 className="navbar-title">movieDB</h1>
        </Link>

        <nav className="nav-links">
          <NavLink
            exact
            to="/"
            className="nav-item"
            activeClassName="active"
          >
            Popular
          </NavLink>
          <NavLink
            to="/top-rated"
            className="nav-item"
            activeClassName="active"
          >
            Top Rated
          </NavLink>
          <NavLink
            to="/upcoming"
            className="nav-item"
            activeClassName="active"
          >
            Upcoming
          </NavLink>
        </nav>

        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            className="search-input"
            placeholder="Movie Name"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search movies"
          />
          <button type="submit" className="search-btn">
            Search
          </button>
        </form>
      </div>
    </header>
  );
};

export default Navbar;