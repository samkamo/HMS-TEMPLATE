const express = require("express");
const router = express.Router();
const { 
  addConsultation, 
  getConsultations, 
  getConsultationById,
  getConsultationsByPatient,
  getConsultationsByDoctor,
  updateConsultation,
  deleteConsultation
} = require("../controllers/consultationcontroller");
const { protect } = require("../middleware/authmiddleware");

router.post("/", protect, addConsultation);
router.get("/", protect, getConsultations);
router.get("/:id", protect, getConsultationById);
router.get("/patient/:patientId", protect, getConsultationsByPatient);
router.get("/doctor/:doctorId", protect, getConsultationsByDoctor);
router.put("/:id", protect, updateConsultation);
router.delete("/:id", protect, deleteConsultation);

module.exports = router;
