const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  patientName: String,
  fName: String,
  lName: String,
  address: String,
  telephone: String,
  gender: String,
  registrationDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Patient", patientSchema);