import React from 'react';

const SortControls = ({ sortConfig, onSortChange }) => {
  const handleSortChange = (sortBy) => {
    // If the same column is clicked, toggle the sort order
    const newSortOrder = sortConfig.sortBy === sortBy && sortConfig.sortOrder === 'asc' ? 'desc' : 'asc';
    onSortChange(sortBy, newSortOrder);
  };

  const getSortIcon = (sortBy) => {
    if (sortConfig.sortBy !== sortBy) {
      return (
        <svg className="w-4 h-4 ml-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
        </svg>
      );
    }
    
    if (sortConfig.sortOrder === 'asc') {
      return (
        <svg className="w-4 h-4 ml-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      );
    } else {
      return (
        <svg className="w-4 h-4 ml-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      );
    }
  };

  return (
    <div className="flex space-x-4">
      <button
        onClick={() => handleSortChange('date')}
        className={`flex items-center px-3 py-1.5 text-sm rounded-md ${
          sortConfig.sortBy === 'date' 
            ? 'bg-blue-100 text-blue-700 font-medium' 
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        Date {getSortIcon('date')}
      </button>
      
      <button
        onClick={() => handleSortChange('quantity')}
        className={`flex items-center px-3 py-1.5 text-sm rounded-md ${
          sortConfig.sortBy === 'quantity' 
            ? 'bg-blue-100 text-blue-700 font-medium' 
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        Quantity {getSortIcon('quantity')}
      </button>
      
      <button
        onClick={() => handleSortChange('customerName')}
        className={`flex items-center px-3 py-1.5 text-sm rounded-md ${
          sortConfig.sortBy === 'customerName' 
            ? 'bg-blue-100 text-blue-700 font-medium' 
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        Customer Name {getSortIcon('customerName')}
      </button>
    </div>
  );
};

export default SortControls;