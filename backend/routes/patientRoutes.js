const express = require("express");
const router = express.Router();
const { addPatient, getPatients } = require("../controllers/patientcontroller");
const { protect } = require("../middleware/authmiddleware");

router.post("/", protect, addPatient);
router.get("/", protect, getPatients);

module.exports = router;