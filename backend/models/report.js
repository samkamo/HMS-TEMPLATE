const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
  reportDate: { type: Date, default: Date.now },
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
  bill: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Bill"
  },
  reportType: { type: String, required: true, enum: ["Laboratory", "Imaging", "Pathology", "Other"] },
  reportTitle: String,
  findings: String,
  recommendation: String,
  laboratoryFee: { type: Number, default: 0 },
  status: { type: String, default: "Pending", enum: ["Pending", "Completed", "Approved"] }
});

module.exports = mongoose.model("Report", reportSchema);
