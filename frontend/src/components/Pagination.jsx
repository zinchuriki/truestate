import React from "react";

const Pagination = ({ pagination, onPageChange }) => {
  const {
    currentPage = 1,
    totalPages = 1,
    hasNext = false,
    hasPrev = false,
    totalItems = 0,
  } = pagination || {};

  if (totalPages <= 1) return null;

  const pageSize = 10; 

  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  const startItem = totalItems > 0 ? (currentPage - 1) * pageSize + 1 : 0;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="flex items-center justify-between">
      {/* Mobile Buttons */}
      <div className="flex-1 flex justify-between sm:hidden">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!hasPrev}
          className={`px-4 py-2 border rounded-md text-sm font-medium ${
            hasPrev
              ? "text-gray-700 bg-white hover:bg-gray-50"
              : "text-gray-400 bg-gray-100 cursor-not-allowed"
          }`}
        >
          Previous
        </button>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNext}
          className={`ml-3 px-4 py-2 border rounded-md text-sm font-medium ${
            hasNext
              ? "text-gray-700 bg-white hover:bg-gray-50"
              : "text-gray-400 bg-gray-100 cursor-not-allowed"
          }`}
        >
          Next
        </button>
      </div>

      {/* Desktop Pagination */}
      <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
        <p className="text-sm text-gray-700">
          Showing <span className="font-medium">{startItem}</span> to{" "}
          <span className="font-medium">{endItem}</span> of{" "}
          <span className="font-medium">{totalItems}</span> results
        </p>

        <nav
          className="inline-flex rounded-md shadow-sm -space-x-px"
          aria-label="Pagination"
        >
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={!hasPrev}
            className={`px-2 py-2 border rounded-l-md text-sm font-medium ${
              hasPrev
                ? "text-gray-500 bg-white hover:bg-gray-50"
                : "text-gray-300 bg-gray-100 cursor-not-allowed"
            }`}
          >
            Prev
          </button>

          {pageNumbers.map((page, index) =>
            page === "..." ? (
              <span
                key={index}
                className="px-4 py-2 border bg-white text-gray-700"
              >
                ...
              </span>
            ) : (
              <button
                key={page}
                onClick={() => onPageChange(page)}
                className={`px-4 py-2 border text-sm font-medium ${
                  currentPage === page
                    ? "bg-blue-50 border-blue-500 text-blue-600 font-semibold"
                    : "text-gray-500 bg-white hover:bg-gray-50"
                }`}
              >
                {page}
              </button>
            )
          )}

          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={!hasNext}
            className={`px-2 py-2 border rounded-r-md text-sm font-medium ${
              hasNext
                ? "text-gray-500 bg-white hover:bg-gray-50"
                : "text-gray-300 bg-gray-100 cursor-not-allowed"
            }`}
          >
            Next
          </button>
        </nav>
      </div>
    </div>
  );
};

export default Pagination;
