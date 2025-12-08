const mongoose = require("mongoose");

const SalesSchema = new mongoose.Schema({}, { strict: false });


module.exports = mongoose.model("Sales", SalesSchema, "sales");
