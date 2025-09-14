require("dotenv").config();
const express = require("express");
const passport = require("passport");
const connectDB = require("./src/config/db");
const errorHandler = require("./src/middlewares/errorMiddleware");

// Connect DB
connectDB();

// Init app
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Passport Config
require("./src/config/passport")(passport);
app.use(passport.initialize());

// Routes
app.use("/api/auth", require("./src/routes/authRouter"));
app.use("/api/users", require("./src/routes/userRouter"));
app.use("/api/courses", require("./src/routes/courseRouter"));
app.use("/api/quizzes", require("./src/routes/quizRouter"));
app.use("/api/rewards", require("./src/routes/rewardRouter"));

// Error middleware
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port http://localhost:${PORT}`)
);
