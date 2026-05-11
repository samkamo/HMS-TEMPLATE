const express = require("express");
const router = express.Router();
const {
  addDepartment,
  getDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment
} = require("../controllers/departmentcontroller");
const { protect } = require("../middleware/authmiddleware");

router.post("/", protect, addDepartment);
router.get("/", protect, getDepartments);
router.get("/:id", protect, getDepartmentById);
router.put("/:id", protect, updateDepartment);
router.delete("/:id", protect, deleteDepartment);

module.exports = router;
