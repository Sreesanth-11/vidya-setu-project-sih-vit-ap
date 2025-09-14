const Reward = require("../models/Reward");

// Add reward
exports.addReward = async (req, res) => {
  try {
    const reward = new Reward(req.body);
    await reward.save();
    res.status(201).json(reward);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get rewards
exports.getRewards = async (req, res) => {
  const rewards = await Reward.find();
  res.json(rewards);
};
