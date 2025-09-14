const express = require("express");
const { addReward, getRewards } = require("../controllers/rewardController");
const { protect } = require("../middlewares/authMiddleware");
const router = express.Router();

router.post("/", protect, addReward);
router.get("/", getRewards);

module.exports = router;
