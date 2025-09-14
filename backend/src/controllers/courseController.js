const Course = require("../models/Course");

// Create course
exports.createCourse = async (req, res) => {
  try {
    const course = new Course({ ...req.body, createdBy: req.user._id });
    await course.save();
    res.status(201).json(course);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all courses
exports.getCourses = async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
};
