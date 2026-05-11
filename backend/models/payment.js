const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  student_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
  amount: Number,
  payment_date: Date
}, { timestamps: true });

module.exports = mongoose.model("Payment", paymentSchema);