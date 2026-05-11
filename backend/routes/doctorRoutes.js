const express = require("express");
const router = express.Router();
const { 
  addDoctor, 
  getDoctors, 
  getDoctorById,
  updateDoctor,
  deleteDoctor
} = require("../controllers/doctorcontroller");
const { protect } = require("../middleware/authmiddleware");

router.post("/", protect, addDoctor);
router.get("/", protect, getDoctors);
router.get("/:id", protect, getDoctorById);
router.put("/:id", protect, updateDoctor);
router.delete("/:id", protect, deleteDoctor);

module.exports = router;