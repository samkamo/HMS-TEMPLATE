const express = require("express");
const router = express.Router();
const { 
  addBill, 
  getBills, 
  getBillById,
  getBillsByPatient,
  updateBill,
  deleteBill,
  markBillAsPaid
} = require("../controllers/billcontroller");
const { protect } = require("../middleware/authmiddleware");

router.post("/", protect, addBill);
router.get("/", protect, getBills);
router.get("/:id", protect, getBillById);
router.get("/patient/:patientId", protect, getBillsByPatient);
router.put("/:id", protect, updateBill);
router.delete("/:id", protect, deleteBill);
router.put("/:id/mark-paid", protect, markBillAsPaid);

module.exports = router;
