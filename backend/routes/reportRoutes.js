const express = require("express");
const router = express.Router();
const { generatePaymentReport } = require("../controllers/reportcontroller");
const { protect } = require("../middleware/authmiddleware");

router.get("/payments", protect, generatePaymentReport);

module.exports = router;
