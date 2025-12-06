const express = require("express");
const router = express.Router();
const { getSales } = require("../controllers/salesController");
const { getSalesData } = require("../services/salesService");

// Main list
router.get("/", getSales);

// Stats
router.get("/stats", (req, res) => {
  const sales = getSalesData();

  const totalRevenue = sales.reduce((a, s) => a + s.finalAmount, 0);
  const totalOrders = sales.length;
  const avgRevenue = totalRevenue / totalOrders;

  res.json({ totalRevenue, totalOrders, avgRevenue });
});

module.exports = router;
