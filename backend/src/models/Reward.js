const mongoose = require("mongoose");

const rewardSchema = new mongoose.Schema({
  name: String,
  coinsRequired: Number,
  description: String,
}, { timestamps: true });

module.exports = mongoose.model("Reward", rewardSchema);
