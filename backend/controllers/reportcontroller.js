const Payment = require("../models/payment");

exports.generatePaymentReport = async (req, res) => {
  try {
    const { start_date, end_date } = req.query;
    let filter = {};

    if (start_date || end_date) {
      filter.payment_date = {};
      if (start_date) filter.payment_date.$gte = new Date(start_date);
      if (end_date) filter.payment_date.$lte = new Date(end_date);
    }

    const payments = await Payment.find(filter).populate('student_id');
    const totalAmount = payments.reduce((sum, payment) => sum + payment.amount, 0);
    res.json({ payments, totalAmount });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
