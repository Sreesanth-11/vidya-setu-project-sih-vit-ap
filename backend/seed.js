const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Load env vars
dotenv.config();

// Import models
const User = require("./src/models/User");
const Course = require("./src/models/Course");
const DailyPlan = require("./src/models/DailyPlan");
const Achievement = require("./src/models/Achievement");
const Quiz = require("./src/models/Quiz");
const Reward = require("./src/models/Reward");

// Connect to DB
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

const seedData = async () => {
  try {
    // Clear old data
    await User.deleteMany();
    await Course.deleteMany();
    await DailyPlan.deleteMany();
    await Achievement.deleteMany();
    await Quiz.deleteMany();
    await Reward.deleteMany();

    console.log("🧹 Old data cleared");

    // Insert Users
    const users = await User.insertMany([
      {
        name: "Aarav Sharma",
        email: "aarav@example.com",
        password: "password123",
        eduLevel: "High School",
        class: "10",
        langPref: "en",
        streak: 5,
        coins: 120,
      },
      {
        name: "Priya Patel",
        email: "priya@example.com",
        password: "securepass",
        eduLevel: "College",
        class: "B.Sc. Computer Science",
        langPref: "en",
        streak: 12,
        coins: 300,
      },
    ]);
    console.log("👤 Users inserted");

    // Insert Courses
    const courses = await Course.insertMany([
      {
        title: "Mathematics Basics",
        description: "Fundamentals of Algebra, Geometry, and Arithmetic",
        subject: "Math",
        level: "Beginner",
        createdBy: users[0]._id,
      },
      {
        title: "Introduction to Physics",
        description: "Covers basic laws of motion and energy",
        subject: "Physics",
        level: "Intermediate",
        createdBy: users[1]._id,
      },
    ]);
    console.log("📘 Courses inserted");

    // Insert Daily Plans
    await DailyPlan.insertMany([
      {
        user: users[0]._id,
        date: new Date(),
        tasks: [
          { title: "Complete Algebra Assignment", completed: false },
          { title: "Read Chapter 2 - Geometry", completed: true },
        ],
      },
      {
        user: users[1]._id,
        date: new Date(),
        tasks: [
          { title: "Revise Newton’s Laws", completed: false },
          { title: "Attempt Physics Quiz", completed: false },
        ],
      },
    ]);
    console.log("📝 Daily Plans inserted");

    // Insert Achievements
    await Achievement.insertMany([
      {
        user: users[0]._id,
        title: "7-Day Learning Streak",
        description: "Completed lessons daily for a week",
      },
      {
        user: users[1]._id,
        title: "First Quiz Completed",
        description: "Successfully finished first quiz attempt",
      },
    ]);
    console.log("🏆 Achievements inserted");

    // Insert Quizzes
    await Quiz.insertMany([
      {
        course: courses[0]._id,
        questions: [
          {
            question: "What is 5 + 7?",
            options: ["10", "11", "12", "13"],
            answer: 2,
          },
          {
            question: "Simplify: 2x + 3x",
            options: ["5", "5x", "6x", "2x^2"],
            answer: 1,
          },
        ],
      },
      {
        course: courses[1]._id,
        questions: [
          {
            question: "Who is known as the father of Physics?",
            options: ["Einstein", "Newton", "Tesla", "Galileo"],
            answer: 1,
          },
          {
            question: "What is the unit of force?",
            options: ["Joule", "Pascal", "Newton", "Watt"],
            answer: 2,
          },
        ],
      },
    ]);
    console.log("❓ Quizzes inserted");

    // Insert Rewards
    await Reward.insertMany([
      {
        name: "Bronze Badge",
        coinsRequired: 100,
        description: "Awarded for completing 5 lessons",
      },
      {
        name: "Silver Badge",
        coinsRequired: 250,
        description: "Awarded for achieving a 7-day streak",
      },
      {
        name: "Gold Badge",
        coinsRequired: 500,
        description: "Awarded for completing 10 quizzes",
      },
    ]);
    console.log("🎁 Rewards inserted");

    console.log("✅ Database seeding complete!");
    process.exit();
  } catch (err) {
    console.error("❌ Seeding error:", err);
    process.exit(1);
  }
};

seedData();
