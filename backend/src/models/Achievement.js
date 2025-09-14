const mongoose = require("mongoose");

const achievementSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: String,
  description: String,
  achievedAt: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model("Achievement", achievementSchema);
