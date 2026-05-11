const Bill = require("../models/bill");
const Consultation = require("../models/consultation");

// Generate unique bill number
const generateBillNumber = () => {
  return "BILL-" + Date.now() + "-" + Math.random().toString(36).substr(2, 9).toUpperCase();
};

exports.addBill = async (req, res) => {
  try {
    const { consultationFee, laboratoryFee, patient, doctor, consultation, reports, description } = req.body;

    const totalAmount = (consultationFee || 0) + (laboratoryFee || 0);

    const bill = await Bill.create({
      billNumber: generateBillNumber(),
      consultationFee: consultationFee || 0,
      laboratoryFee: laboratoryFee || 0,
      totalAmount,
      patient,
      doctor,
      consultation,
      reports: reports || [],
      description,
      paymentStatus: "Pending"
    });

    await bill.populate(["patient", "doctor", "consultation", "reports"]);

    res.status(201).json(bill);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getBills = async (req, res) => {
  try {
    const bills = await Bill.find()
      .populate("patient")
      .populate("doctor")
      .populate("consultation")
      .populate("reports")
      .sort({ createdAt: -1 });

    res.json(bills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getBillById = async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id)
      .populate("patient")
      .populate("doctor")
      .populate("consultation")
      .populate("reports");

    if (!bill) return res.status(404).json({ message: "Bill not found" });
    res.json(bill);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getBillsByPatient = async (req, res) => {
  try {
    const bills = await Bill.find({ patient: req.params.patientId })
      .populate("patient")
      .populate("doctor")
      .populate("consultation")
      .populate("reports")
      .sort({ createdAt: -1 });

    res.json(bills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateBill = async (req, res) => {
  try {
    const { consultationFee, laboratoryFee, paymentStatus } = req.body;

    // Calculate new total if fees are being updated
    let updateData = req.body;
    if (consultationFee !== undefined || laboratoryFee !== undefined) {
      const bill = await Bill.findById(req.params.id);
      const newConsultationFee = consultationFee !== undefined ? consultationFee : bill.consultationFee;
      const newLaboratoryFee = laboratoryFee !== undefined ? laboratoryFee : bill.laboratoryFee;
      updateData.totalAmount = newConsultationFee + newLaboratoryFee;
    }

    updateData.updatedAt = Date.now();

    const bill = await Bill.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate(["patient", "doctor", "consultation", "reports"]);

    if (!bill) return res.status(404).json({ message: "Bill not found" });
    res.json(bill);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteBill = async (req, res) => {
  try {
    const bill = await Bill.findByIdAndDelete(req.params.id);
    if (!bill) return res.status(404).json({ message: "Bill not found" });
    res.json({ message: "Bill deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.markBillAsPaid = async (req, res) => {
  try {
    const bill = await Bill.findByIdAndUpdate(
      req.params.id,
      { paymentStatus: "Paid", paymentDate: Date.now(), updatedAt: Date.now() },
      { new: true }
    ).populate(["patient", "doctor", "consultation", "reports"]);

    if (!bill) return res.status(404).json({ message: "Bill not found" });
    res.json(bill);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};