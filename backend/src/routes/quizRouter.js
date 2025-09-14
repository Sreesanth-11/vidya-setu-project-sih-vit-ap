const express = require("express");
const { createQuiz, getQuiz } = require("../controllers/quizController");
const { protect } = require("../middlewares/authMiddleware");
const router = express.Router();

router.post("/", protect, createQuiz);
router.get("/:id", getQuiz);

module.exports = router;
