import React from 'react';

import { useListingsContext } from '@/context/ListingsContext';

const Pagination = () => {
  const { paginationData, setPaginationData, setFilters, filters } =
    useListingsContext();

  const calculateDisplayMessage = (
    currentPage: number,
    totalItems: number,
    itemsPerPage: number
  ) => {
    const startIndex = (currentPage - 1) * itemsPerPage + 1;
    let endIndex = currentPage * itemsPerPage;
    endIndex = endIndex > totalItems ? totalItems : endIndex;
    return { startIndex, endIndex };
  };

  const { startIndex, endIndex } = calculateDisplayMessage(
    filters.page + 1,
    paginationData.totalItems,
    paginationData.itemsPerPage
  );

  const totalPages = Math.ceil(
    paginationData.totalItems / paginationData.itemsPerPage
  );

  const handlePageChange = (pageNumber: any) => {
    setPaginationData({
      ...paginationData,
      currentPage: pageNumber,
    });
    setFilters({ ...filters, page: pageNumber - 1 });
  };

  // const pageNumbers = [];
  // for (let i = 1; i <= totalPages; i++) {
  //   pageNumbers.push(i);
  // }
  const WINDOW_SIZE = 2;
  // Generate page numbers considering ellipsis logic and avoid repetition
  const pageNumbers = [];
  const currentPage = filters.page + 1; // Convert 0-based index to human-readable

  // Show all pages if few enough
  if (totalPages <= WINDOW_SIZE * 2 + 1) {
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(i);
    }
  } else {
    // Show first, last, current page, and windowSize around current page
    // Avoid repetition by ensuring only shown once if close to edges
    pageNumbers.push(1);
    if (
      currentPage > WINDOW_SIZE + 2 &&
      currentPage < totalPages - WINDOW_SIZE - 1
    ) {
      pageNumbers.push('...');
    }
    for (
      let i = Math.max(
        1,
        Math.min(currentPage - WINDOW_SIZE, totalPages - WINDOW_SIZE - 1)
      );
      i <=
      Math.min(
        totalPages,
        Math.max(currentPage + WINDOW_SIZE, WINDOW_SIZE + 2)
      );
      i++
    ) {
      pageNumbers.push(i);
    }
    if (
      currentPage < totalPages - WINDOW_SIZE - 1 &&
      currentPage > WINDOW_SIZE + 2
    ) {
      pageNumbers.push('...');
    }
    pageNumbers.push(totalPages);
  }

  return (
    <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 px-10 xl:px-16 py-10">
      <div className="text-gray-700 text-base font-medium">
        Showing results {startIndex}-{endIndex} of {paginationData.totalItems}
      </div>
      <div className="space-x-2 text-base font-semibold text-gray-500">
        {pageNumbers.map((pageNumber) => (
          <button
            key={pageNumber}
            onClick={() => handlePageChange(pageNumber)}
            disabled={filters.page + 1 === pageNumber}
            className={`px-4 py-3 border rounded-lg cursor-pointer ${
              filters.page + 1 === pageNumber
                ? 'bg-sale-tag-bg text-secondary'
                : ''
            }`}
          >
            {pageNumber}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Pagination;
