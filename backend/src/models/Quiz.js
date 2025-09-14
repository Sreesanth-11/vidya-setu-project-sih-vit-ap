const mongoose = require("mongoose");

const quizSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
  questions: [
    {
      question: String,
      options: [String],
      answer: Number,
    },
  ],
}, { timestamps: true });

module.exports = mongoose.model("Quiz", quizSchema);
