import React from 'react'
import './Pagination.css'

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  onPrevPage,
  onNextPage,
}) => {
  const handlePrev = () => {
    if (currentPage <= 1) return

    if (typeof onPrevPage === 'function') {
      onPrevPage(currentPage - 1)
    } else if (typeof onPageChange === 'function') {
      onPageChange(currentPage - 1)
    }
  }

  const handleNext = () => {
    if (totalPages && currentPage >= totalPages) return

    if (typeof onNextPage === 'function') {
      onNextPage(currentPage + 1)
    } else if (typeof onPageChange === 'function') {
      onPageChange(currentPage + 1)
    }
  }

  return (
    <div className="pagination-container">
      <button
        type="button"
        className="pagination-btn"
        onClick={handlePrev}
        disabled={currentPage <= 1}
      >
        Prev
      </button>
      <p className="pagination-page-number">{currentPage}</p>
      <button
        type="button"
        className="pagination-btn"
        onClick={handleNext}
        disabled={Boolean(totalPages) && currentPage >= totalPages}
      >
        Next
      </button>
    </div>
  )
}

export default Pagination