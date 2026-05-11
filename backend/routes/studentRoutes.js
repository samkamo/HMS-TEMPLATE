const express = require("express");
const router = express.Router();
const { getStudents, createStudent, updateStudent, deleteStudent } = require("../controllers/studentcontroller");
const { protect } = require("../middleware/authmiddleware");

router.get("/", protect, getStudents);
router.post("/", protect, createStudent);
router.put("/:id", protect, updateStudent);
router.delete("/:id", protect, deleteStudent);

module.exports = router;