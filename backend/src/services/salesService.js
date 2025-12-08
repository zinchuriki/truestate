const Sales = require("../models/sales");

const getSalesData = async (filters = {}, page = 1, limit = 20) => {
  const skip = (page - 1) * limit;

  const data = await Sales.find(filters)
    .skip(skip)
    .limit(limit)
    .lean();

  const total = await Sales.countDocuments(filters);

  return { data, total };
};

module.exports = { getSalesData };
