const express = require("express");
const { createCourse, getCourses } = require("../controllers/courseController");
const { protect } = require("../middlewares/authMiddleware");
const router = express.Router();

router.post("/", protect, createCourse);
router.get("/", getCourses);

module.exports = router;
