import React, { useState, useEffect } from "react";
import SearchBar from "./SearchBar";
import FilterPanel from "./FilterPanel";
import SortControls from "./SortControls";
import DataTable from "./DataTable";
import Pagination from "./Pagination";
import { getSalesData } from "../services/api";

const SalesManagementSystem = () => {
  const [salesData, setSalesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  // Filter state
  const [filters, setFilters] = useState({
    customerRegion: [],
    gender: [],
    ageMin: "",
    ageMax: "",
    productCategory: [],
    tags: [],
    paymentMethod: [],
    dateFrom: "",
    dateTo: "",
  });

  
  const [sortConfig, setSortConfig] = useState({
    sortBy: "date",
    sortOrder: "desc",
  });

  
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    hasNext: false,
    hasPrev: false,
  });

  
  useEffect(() => {
    const fetchData = async () => {
      try {
       

        setLoading(true);

        const params = {
          search: searchTerm,
          customerRegion: filters.customerRegion.join(","),
          gender: filters.gender.join(","),
          ageMin: filters.ageMin,
          ageMax: filters.ageMax,
          productCategory: filters.productCategory.join(","),
          tags: filters.tags.join(","),
          paymentMethod: filters.paymentMethod.join(","),
          dateFrom: filters.dateFrom,
          dateTo: filters.dateTo,
          sortBy: sortConfig.sortBy,
          sortOrder: sortConfig.sortOrder,
          page: pagination.currentPage,
          limit: 10,
        };

        const response = await getSalesData(params);
         console.log("API DATA:", response.data[0]);

        setSalesData(response.data || []);

  
        setPagination((prev) => {
          if (
            prev.currentPage !== response.currentPage ||
            prev.totalPages !== response.totalPages ||
            prev.totalItems !== response.totalRecords
          ) {
            return {
              currentPage: response.currentPage,
              totalPages: response.totalPages,
              totalItems: response.totalRecords,
              hasNext: response.currentPage < response.totalPages,
              hasPrev: response.currentPage > 1,
            };
          }
          return prev;
        });

        setError(null);
      } catch (err) {
        setError("Failed to fetch data");
        console.error("Error fetching sales data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [searchTerm, filters, sortConfig, pagination.currentPage]);

  // Handlers
  const handleSearchChange = (term) => {
    setSearchTerm(term);
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handleFilterChange = (filterName, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value,
    }));
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handleSortChange = (sortBy, sortOrder) => {
    setSortConfig({ sortBy, sortOrder });
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handlePageChange = (page) => {
    setPagination((prev) => ({ ...prev, currentPage: page }));
  };

  const resetFilters = () => {
    setFilters({
      customerRegion: [],
      gender: [],
      ageMin: "",
      ageMax: "",
      productCategory: [],
      tags: [],
      paymentMethod: [],
      dateFrom: "",
      dateTo: "",
    });
    setSearchTerm("");
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Retail Sales Management System
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left sidebar - Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
                <button
                  onClick={resetFilters}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  Reset All
                </button>
              </div>
              <FilterPanel
                filters={filters}
                onFilterChange={handleFilterChange}
              />
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow">
              {/* Search + sorting */}
              <div className="p-6 border-b border-gray-200">
                <SearchBar
                  searchTerm={searchTerm}
                  onSearchChange={handleSearchChange}
                />

                <div className="mt-4 flex flex-wrap gap-4 items-center">
                  <SortControls
                    sortConfig={sortConfig}
                    onSortChange={handleSortChange}
                  />

                  {pagination.totalItems > 0 && (
                    <div className="text-sm text-gray-500">
                      Showing{" "}
                      {Math.min(
                        (pagination.currentPage - 1) * 10 + 1,
                        pagination.totalItems
                      )}{" "}
                      -{" "}
                      {Math.min(
                        pagination.currentPage * 10,
                        pagination.totalItems
                      )}{" "}
                      of {pagination.totalItems} records
                    </div>
                  )}
                </div>
              </div>

              {/* Data table */}
              <div className="overflow-x-auto">
                {loading ? (
                  <div className="p-8 text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading sales data...</p>
                  </div>
                ) : error ? (
                  <div className="p-8 text-center">
                    <p className="text-red-600">{error}</p>
                  </div>
                ) : (
                  <DataTable data={salesData} />
                )}
              </div>

              {/* Pagination */}
              <div className="p-6 border-t border-gray-200">
                <Pagination
                  pagination={pagination}
                  onPageChange={handlePageChange}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesManagementSystem;
