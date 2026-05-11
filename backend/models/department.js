const mongoose = require("mongoose");

const departmentSchema = new mongoose.Schema({
  departmentCode: { type: String, unique: true },
  departmentName: String
});

module.exports = mongoose.model("Department", departmentSchema);