const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  full_name: String,
  class: String,
  parent_phone: String
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);