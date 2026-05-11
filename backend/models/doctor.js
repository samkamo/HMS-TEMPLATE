const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  docId: { type: String, unique: true },
  fName: String,
  lName: String,
  specialization: String,
  telephone: String,
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department",
    default: null
  }
});

module.exports = mongoose.model("Doctor", doctorSchema);