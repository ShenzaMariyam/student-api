const express = require("express");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();
const filePath = path.join(__dirname, "../data/students.json");

// Utility: read students file
const readStudents = () => {
  try {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data || "[]");
  } catch (err) {
    return [];
  }
};

// Utility: write students file
const writeStudents = (students) => {
  fs.writeFileSync(filePath, JSON.stringify(students, null, 2));
};

// ✅ Task 1: Add new student
router.post("/", (req, res) => {
  const { name, age, course, year, status } = req.body;

  // Validation
  if (!name || !course || !year) {
    return res.status(400).json({ error: "Name, course, and year are required." });
  }
  if (typeof age !== "number" || age <= 0) {
    return res.status(400).json({ error: "Age must be a number greater than 0." });
  }

  const newStudent = {
    id: uuidv4(),
    name,
    age,
    course,
    year,
    status: status || "active",
  };

  const students = readStudents();
  students.push(newStudent);
  writeStudents(students);

  res.status(201).json(newStudent);
});

// ✅ Task 2: Get all students
router.get("/", (req, res) => {
  try {
    const students = readStudents();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: "Failed to read student records." });
  }
});

module.exports = router;
