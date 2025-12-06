import React from 'react';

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
          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Customer
          </th>
          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Product
          </th>
          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Quantity
          </th>
          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Amount
          </th>
          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Date
          </th>
          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Status
          </th>
        </tr>
      </thead>
      <tbody className="bg-white divide-y divide-gray-200">
        {data.map((sale, index) => (
          <tr key={sale.customerID || index} className="hover:bg-gray-50">
            <td className="px-6 py-4 whitespace-nowrap">
              <div className="text-sm font-medium text-gray-900">{sale.customerName}</div>
              <div className="text-sm text-gray-500">{sale.customerRegion} • {sale.gender}</div>
            </td>
            <td className="px-6 py-4">
              <div className="text-sm font-medium text-gray-900">{sale.productName}</div>
              <div className="text-sm text-gray-500">{sale.brand} • {sale.productCategory}</div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {sale.quantity}
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
              <div className="text-gray-900">${sale.finalAmount?.toFixed(2)}</div>
              <div className="text-sm text-gray-500">Discount: {sale.discountPercentage}%</div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {new Date(sale.date).toLocaleDateString()}
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                sale.orderStatus === 'Delivered' 
                  ? 'bg-green-100 text-green-800' 
                  : sale.orderStatus === 'Processing' 
                    ? 'bg-yellow-100 text-yellow-800' 
                    : sale.orderStatus === 'Shipped' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-gray-100 text-gray-800'
              }`}>
                {sale.orderStatus}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DataTable;