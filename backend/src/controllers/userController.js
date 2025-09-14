const User = require("../models/User");

// Get current user
exports.getProfile = async (req, res) => {
  res.json(req.user);
};
