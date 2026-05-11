const Payment = require("../models/payment");
const Student = require("../models/student");

exports.getPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate('student_id');
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createPayment = async (req, res) => {
  try {
    const { student_id, amount, payment_date } = req.body;

    const student = await Student.findById(student_id);
    if (!student) return res.status(404).json({ message: "Student not found" });

    const payment = await Payment.create({
      student_id,
      amount,
      payment_date: payment_date ? new Date(payment_date) : new Date()
    });
    res.status(201).json(payment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updatePayment = async (req, res) => {
  try {
    const { id } = req.params;
    const { student_id, amount, payment_date } = req.body;
    const payment = await Payment.findByIdAndUpdate(id, {
      student_id,
      amount,
      payment_date
    }, { new: true });
    if (!payment) return res.status(404).json({ message: "Payment not found" });
    res.json(payment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deletePayment = async (req, res) => {
  try {
    const { id } = req.params;
    const payment = await Payment.findByIdAndDelete(id);
    if (!payment) return res.status(404).json({ message: "Payment not found" });
    res.json({ message: "Payment deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};