const Quiz = require("../models/Quiz");

// Create quiz
exports.createQuiz = async (req, res) => {
  try {
    const quiz = new Quiz(req.body);
    await quiz.save();
    res.status(201).json(quiz);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get quiz
exports.getQuiz = async (req, res) => {
  const quiz = await Quiz.findById(req.params.id);
  res.json(quiz);
};
