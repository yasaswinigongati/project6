import React from 'react'
import './Pagination.css'

const Pagination = ({currentPage, totalPages, onPageChange}) => {
  if (totalPages <= 1) return null

  // TMDB caps pagination at 500 pages
  const maxPages = Math.min(totalPages, 500)

  return (
    <div className="pagination">
      <button
        type="button"
        className="page-btn"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Previous
      </button>

      <span className="page-info">
        Page <strong>{currentPage}</strong> of <strong>{maxPages}</strong>
      </span>

      <button
        type="button"
        className="page-btn"
        disabled={currentPage >= maxPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </button>
    </div>
  )
}

export default Pagination
