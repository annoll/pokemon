import Button from "../ui/Button";
import "./Pagination.css";

const Pagination = ({ currentPage, totalPages, onPageChange, isLoading }) => (
  <nav className="pagination" aria-label="Pagination">
    <Button
      onClick={() => onPageChange(currentPage - 1)}
      disabled={currentPage === 1 || isLoading}
    >
      Previous
    </Button>

    <span className="pagination__status">
      Page {currentPage} of {totalPages}
    </span>

    <Button
      onClick={() => onPageChange(currentPage + 1)}
      disabled={currentPage === totalPages || isLoading}
    >
      Next
    </Button>
  </nav>
);

export default Pagination;
