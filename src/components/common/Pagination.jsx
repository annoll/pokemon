const Pagination = ({ currentPage, totalPages, onPageChange, isLoading }) => {
  return (
    <div className={`pagination ${isLoading ? "loading" : ""}`}>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1 || isLoading}
      >
        {isLoading && currentPage > 1 ? "⌛" : "Previous"}
      </button>

      <span>
        Page {currentPage} of {totalPages}
      </span>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages || isLoading}
      >
        {isLoading && currentPage < totalPages ? "⌛" : "Next"}
      </button>
    </div>
  );
};

export default Pagination;
