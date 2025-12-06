const { getSalesData } = require("../services/salesService");

exports.getSales = (req, res) => {
  let sales = getSalesData();

  const {
    search,
    customerRegion,
    gender,
    ageMin,
    ageMax,
    productCategory,
    tags,
    paymentMethod,
    dateFrom,
    dateTo,
    sortBy,
    sortOrder
  } = req.query;

  
  if (search) {
    const s = search.toLowerCase();
    sales = sales.filter(item =>
      item.customerName.toLowerCase().includes(s) ||
      item.phone.includes(s)
    );
  }

  
  if (customerRegion) {
    const regions = customerRegion.split(",");
    sales = sales.filter(item => regions.includes(item.customerRegion));
  }

  
  if (gender) {
    const genders = gender.split(",");
    sales = sales.filter(item => genders.includes(item.gender));
  }

  
  if (ageMin) sales = sales.filter(item => item.age >= parseInt(ageMin));
  if (ageMax) sales = sales.filter(item => item.age <= parseInt(ageMax));

  
  if (productCategory) {
    const cats = productCategory.split(",");
    sales = sales.filter(item => cats.includes(item.productCategory));
  }

  //  Tags
  if (tags) {
    const t = tags.split(",");
    sales = sales.filter(item =>
      item.tags.some(tag => t.includes(tag))
    );
  }

  //  Payment Method
  if (paymentMethod) {
    const methods = paymentMethod.split(",");
    sales = sales.filter(item => methods.includes(item.paymentMethod));
  }

  //  Date Range
  if (dateFrom) sales = sales.filter(item => new Date(item.date) >= new Date(dateFrom));
  if (dateTo) sales = sales.filter(item => new Date(item.date) <= new Date(dateTo));

  //  Sorting
  if (sortBy) {
    sales = sales.sort((a, b) => {
      const aVal = a[sortBy];
      const bVal = b[sortBy];
      return sortOrder === "asc" ? (aVal > bVal ? 1 : -1) : (aVal < bVal ? 1 : -1);
    });
  }

  //  Pagination
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  const paginatedData = sales.slice(startIndex, endIndex);

  res.json({
    data: paginatedData,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(sales.length / limit),
      totalItems: sales.length,
      hasNext: endIndex < sales.length,
      hasPrev: startIndex > 0,
    }
  });
};
