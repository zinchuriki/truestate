import React, { useState } from 'react';

const FilterPanel = ({ filters, onFilterChange }) => {
  // Sample unique values for filters (in a real app, these would come from the API)
  const uniqueValues = {
    customerRegion: ['North', 'South', 'East', 'West', 'Central'],
    gender: ['Male', 'Female'],
    productCategory: ['Electronics', 'Accessories'],
    tags: ['wireless', 'bluetooth', 'premium', 'smart', 'fitness', 'portable', 'waterproof', 'leather', 'professional', 'compact', 'tablet', 'home', 'automation', 'gaming', 'rgb', 'storage', 'high-capacity'],
    paymentMethod: ['Credit Card', 'Debit Card', 'Cash', 'UPI']
  };

  const handleMultiSelectChange = (filterName, value) => {
    const currentValues = filters[filterName] || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    
    onFilterChange(filterName, newValues);
  };

  const handleRangeChange = (filterName, value) => {
    onFilterChange(filterName, value);
  };

  const handleDateChange = (filterName, value) => {
    onFilterChange(filterName, value);
  };

  return (
    <div className="space-y-6">
      {/* Customer Region Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Customer Region</label>
        <div className="space-y-2">
          {uniqueValues.customerRegion.map(region => (
            <div key={region} className="flex items-center">
              <input
                type="checkbox"
                id={`region-${region}`}
                checked={filters.customerRegion.includes(region)}
                onChange={() => handleMultiSelectChange('customerRegion', region)}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor={`region-${region}`} className="ml-2 text-sm text-gray-700">
                {region}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Gender Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
        <div className="space-y-2">
          {uniqueValues.gender.map(gender => (
            <div key={gender} className="flex items-center">
              <input
                type="checkbox"
                id={`gender-${gender}`}
                checked={filters.gender.includes(gender)}
                onChange={() => handleMultiSelectChange('gender', gender)}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor={`gender-${gender}`} className="ml-2 text-sm text-gray-700">
                {gender}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Age Range Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Age Range</label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.ageMin}
            onChange={(e) => handleRangeChange('ageMin', e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.ageMax}
            onChange={(e) => handleRangeChange('ageMax', e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Product Category Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Product Category</label>
        <div className="space-y-2">
          {uniqueValues.productCategory.map(category => (
            <div key={category} className="flex items-center">
              <input
                type="checkbox"
                id={`category-${category}`}
                checked={filters.productCategory.includes(category)}
                onChange={() => handleMultiSelectChange('productCategory', category)}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor={`category-${category}`} className="ml-2 text-sm text-gray-700">
                {category}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Tags Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
        <div className="max-h-40 overflow-y-auto space-y-2">
          {uniqueValues.tags.map(tag => (
            <div key={tag} className="flex items-center">
              <input
                type="checkbox"
                id={`tag-${tag}`}
                checked={filters.tags.includes(tag)}
                onChange={() => handleMultiSelectChange('tags', tag)}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor={`tag-${tag}`} className="ml-2 text-sm text-gray-700">
                {tag}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Method Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
        <div className="space-y-2">
          {uniqueValues.paymentMethod.map(method => (
            <div key={method} className="flex items-center">
              <input
                type="checkbox"
                id={`payment-${method}`}
                checked={filters.paymentMethod.includes(method)}
                onChange={() => handleMultiSelectChange('paymentMethod', method)}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor={`payment-${method}`} className="ml-2 text-sm text-gray-700">
                {method}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Date Range Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="date"
            value={filters.dateFrom}
            onChange={(e) => handleDateChange('dateFrom', e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <input
            type="date"
            value={filters.dateTo}
            onChange={(e) => handleDateChange('dateTo', e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;