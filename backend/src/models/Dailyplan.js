const mongoose = require("mongoose");

const dailyPlanSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  date: { type: Date, default: Date.now },
  tasks: [
    {
      title: String,
      completed: { type: Boolean, default: false },
    },
  ],
}, { timestamps: true });

module.exports = mongoose.model("DailyPlan", dailyPlanSchema);
