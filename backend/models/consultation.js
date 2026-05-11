const mongoose = require("mongoose");

const consultationSchema = new mongoose.Schema({
  consultationDate: { type: Date, default: Date.now },
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Patient",
    required: true
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor",
    required: true
  },
  consultationFee: { type: Number, required: true },
  symptoms: String,
  diagnosis: String,
  treatment: String,
  notes: String,
  status: { type: String, default: "Completed", enum: ["Pending", "Completed", "Cancelled"] }
});

module.exports = mongoose.model("Consultation", consultationSchema);
