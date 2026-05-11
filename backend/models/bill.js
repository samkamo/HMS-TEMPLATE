const mongoose = require("mongoose");

const billSchema = new mongoose.Schema({
  billNumber: { type: String, unique: true },
  consultationFee: { type: Number, default: 0 },
  laboratoryFee: { type: Number, default: 0 },
  totalAmount: { type: Number, required: true },
  paymentDate: { type: Date, default: Date.now },
  paymentStatus: { type: String, default: "Pending", enum: ["Pending", "Paid", "Partial"] },
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor"
  },
  consultation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Consultation"
  },
  reports: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Report"
  }],
  description: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Bill", billSchema);