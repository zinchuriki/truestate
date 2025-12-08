import React from "react";

const DataTable = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-500">No sales data found.</p>
      </div>
    );
  }

  return (
    <table className="min-w-full divide-y divide-gray-200">
      <thead className="bg-gray-50">
        <tr>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Customer
          </th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Product
          </th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Quantity
          </th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Amount
          </th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Date
          </th>
          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Status
          </th>
        </tr>
      </thead>

      <tbody className="bg-white divide-y divide-gray-200">
        {data.map((sale, index) => (
          <tr key={sale._id || index} className="hover:bg-gray-50">
            {/* Customer */}
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="text-sm font-medium text-gray-900">
                {sale.customerName || "Unknown"}
              </div>
              <div className="text-sm text-gray-500">
                {sale.customerRegion || "N/A"} • {sale.gender || "N/A"}
              </div>
            </td>

            {/* Product */}
            <td className="px-6 py-4">
              <div className="text-sm font-medium text-gray-900">
                {sale.productName || "N/A"}
              </div>
              <div className="text-sm text-gray-500">
                {sale.brand || "N/A"} • {sale.productCategory || "N/A"}
              </div>
            </td>

            {/* Quantity */}
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
              {sale.quantity ?? 0}
            </td>

            {/* Amount */}
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
              <div className="text-gray-900">
                ${Number(sale.finalAmount || 0).toFixed(2)}
              </div>
              <div className="text-sm text-gray-500">
                Discount: {sale.discount || 0}%
              </div>
            </td>

            {/* Date */}
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
              {sale.date ? new Date(sale.date).toLocaleDateString() : "N/A"}
            </td>

            {/* Status */}
            <td className="px-6 py-4 whitespace-nowrap">
              <span
                className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                  sale.status === "Discount Applied"
                    ? "bg-green-100 text-green-800"
                    : sale.status === "No Discount"
                    ? "bg-gray-100 text-gray-800"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {sale.status || "Unknown"}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DataTable;
