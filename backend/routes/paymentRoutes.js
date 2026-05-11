const express = require("express");
const router = express.Router();
const { getPayments, createPayment, updatePayment, deletePayment } = require("../controllers/paymentcontroller");
const { protect } = require("../middleware/authmiddleware");

router.get("/", protect, getPayments);
router.post("/", protect, createPayment);
router.put("/:id", protect, updatePayment);
router.delete("/:id", protect, deletePayment);

module.exports = router;