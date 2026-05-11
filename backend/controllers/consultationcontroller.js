const Consultation = require("../models/consultation");
const Patient = require("../models/patient");
const Doctor = require("../models/doctor");

exports.addConsultation = async (req, res) => {
  try {
    const { patient, doctor, consultationFee, symptoms, diagnosis, treatment, notes } = req.body;

    // Validate patient and doctor exist
    const patientExists = await Patient.findById(patient);
    const doctorExists = await Doctor.findById(doctor);

    if (!patientExists) return res.status(404).json({ message: "Patient not found" });
    if (!doctorExists) return res.status(404).json({ message: "Doctor not found" });

    const consultation = await Consultation.create({
      patient,
      doctor,
      consultationFee,
      symptoms,
      diagnosis,
      treatment,
      notes,
      status: "Completed"
    });

    await consultation.populate(["patient", "doctor"]);

    res.status(201).json(consultation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getConsultations = async (req, res) => {
  try {
    const consultations = await Consultation.find()
      .populate("patient")
      .populate("doctor")
      .sort({ consultationDate: -1 });

    res.json(consultations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getConsultationById = async (req, res) => {
  try {
    const consultation = await Consultation.findById(req.params.id)
      .populate("patient")
      .populate("doctor");

    if (!consultation) return res.status(404).json({ message: "Consultation not found" });
    res.json(consultation);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getConsultationsByPatient = async (req, res) => {
  try {
    const consultations = await Consultation.find({ patient: req.params.patientId })
      .populate("patient")
      .populate("doctor")
      .sort({ consultationDate: -1 });

    res.json(consultations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getConsultationsByDoctor = async (req, res) => {
  try {
    const consultations = await Consultation.find({ doctor: req.params.doctorId })
      .populate("patient")
      .populate("doctor")
      .sort({ consultationDate: -1 });

    res.json(consultations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateConsultation = async (req, res) => {
  try {
    const consultation = await Consultation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate(["patient", "doctor"]);

    if (!consultation) return res.status(404).json({ message: "Consultation not found" });
    res.json(consultation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteConsultation = async (req, res) => {
  try {
    const consultation = await Consultation.findByIdAndDelete(req.params.id);
    if (!consultation) return res.status(404).json({ message: "Consultation not found" });
    res.json({ message: "Consultation deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
