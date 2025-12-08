const Sales = require("../models/sales");

const getSales = async (req, res) => {
  try {
    const {
      search = "",
      gender,
      ageMin,
      ageMax,
      customerRegion,
      customerType,
      dateFrom,
      dateTo,
      sortBy = "date", 
      sortOrder = "desc",
      page = 1,
      limit = 25,
    } = req.query;

    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    const query = {};

    
    if (search) {
      query.$or = [
        { "Customer Name": new RegExp(search, "i") },
        { "Phone Number": new RegExp(search, "i") },
      ];
    }

    if (gender) query["Gender"] = gender;
    if (customerRegion) query["Customer Region"] = customerRegion;
    if (customerType) query["Customer Type"] = customerType;

    if (ageMin || ageMax) {
      query["Age"] = {};
      if (ageMin) query["Age"].$gte = Number(ageMin);
      if (ageMax) query["Age"].$lte = Number(ageMax);
    }

    if (dateFrom || dateTo) {
      query["Date"] = {};
      if (dateFrom) query["Date"].$gte = new Date(dateFrom);
      if (dateTo) query["Date"].$lte = new Date(dateTo);
    }

    const totalRecords = await Sales.countDocuments(query);

  
    const fieldMap = {
      date: "Date",
      quantity: "Quantity",
      customerName: "Customer Name",
      finalAmount: "Final Amount",
    };

    const sortField = fieldMap[sortBy] || "Date";
    const sortValue = sortOrder === "asc" ? 1 : -1;

    const sales = await Sales.find(query)
      .sort({ [sortField]: sortValue })
      .skip(skip)
      .limit(limitNum);

    
    const formattedData = sales.map((sale) => ({
      _id: sale._id,
      customerName: sale["Customer Name"],
      customerRegion: sale["Customer Region"],
      gender: sale["Gender"],
      productName: sale["Product Name"],
      productCategory: sale["Product Category"],
      brand: sale["Brand"],
      quantity: sale["Quantity"],
      discount: sale["Discount Percentage"],
      finalAmount: sale["Final Amount"],
      date: sale["Date"] ? new Date(sale["Date"]) : null,
      status: sale["Order Status"],
    }));

    return res.json({
      data: formattedData,
      currentPage: pageNum,
      totalPages: Math.ceil(totalRecords / limitNum),
      totalRecords,
      hasNext: pageNum < Math.ceil(totalRecords / limitNum),
      hasPrev: pageNum > 1,
    });
  } catch (err) {
    console.error("❌ Backend Error:", err);
    return res.status(500).json({ message: "Server Error" });
  }
};

module.exports = { getSales };
