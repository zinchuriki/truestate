const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

const salesData = [];

const loadCSVData = () => {
  const filePath = path.join(__dirname, "../../truestate_assignment_dataset.csv");

  fs.createReadStream(filePath)
    .pipe(csv())
    .on("data", (row) => {
      salesData.push({
        transactionID: row["Transaction ID"],
        date: row["Date"],
        customerID: row["Customer ID"],
        customerName: row["Customer Name"],
        phone: row["Phone Number"],
        gender: row["Gender"],
        age: parseInt(row["Age"]),
        customerRegion: row["Customer Region"],
        customerType: row["Customer Type"],
        productID: row["Product ID"],
        productName: row["Product Name"],
        brand: row["Brand"],
        productCategory: row["Product Category"],
        tags: row["Tags"] ? row["Tags"].split(",") : [],
        quantity: parseInt(row["Quantity"]),
        price: parseFloat(row["Price Per Unit"]),
        discount: parseFloat(row["Discount Percentage"]),
        totalAmount: parseFloat(row["Total Amount"]),
        finalAmount: parseFloat(row["Final Amount"]),
      });
    })
    .on("end", () => {
      console.log("CSV Data Loaded:", salesData.length, "records");
    });
};

// Load file immediately
loadCSVData();

const getSalesData = () => salesData;

module.exports = { getSalesData };
