/**
 * ============================================
 * Student CRUD REST API Server
 * ============================================
 * 
 * Setup Steps:
 *   1. Run `npm install` to install dependencies
 *   2. Run `npm start` to start the server
 *   3. Open http://localhost:3000 in your browser
 *   4. Use Postman to test the API endpoints
 * 
 * Endpoints:
 *   POST   /students      → Add a new student
 *   GET    /students      → Fetch all students
 *   GET    /students/:id  → Fetch one student by ID
 *   PUT    /students/:id  → Update a student by ID
 *   DELETE /students/:id  → Delete a student by ID
 * ============================================
 */

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Path to the JSON data file
const DATA_FILE = path.join(__dirname, 'students.json');

// ─── Middleware ───────────────────────────────────────────────
app.use(cors());                          // Enable CORS for all origins
app.use(express.json());                  // Parse JSON request bodies
app.use(express.static(path.join(__dirname, 'public'))); // Serve frontend files

// ─── Helper Functions ────────────────────────────────────────

/**
 * Read students from the JSON file.
 * If the file doesn't exist, create it with an empty array.
 */
function readStudents() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
      return [];
    }
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading students file:', error.message);
    return [];
  }
}

/**
 * Write students array to the JSON file.
 */
function writeStudents(students) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing students file:', error.message);
    return false;
  }
}

/**
 * Validate that all required fields are present and non-empty.
 */
function validateStudent(student) {
  const { studentId, name, address, grade } = student;
  const errors = [];

  if (!studentId || String(studentId).trim() === '') errors.push('Student ID is required');
  if (!name || String(name).trim() === '') errors.push('Student Name is required');
  if (!address || String(address).trim() === '') errors.push('Student Address is required');
  if (!grade || String(grade).trim() === '') errors.push('Grade is required');

  return errors;
}

// ─── API Routes ──────────────────────────────────────────────

/**
 * POST /students
 * Add a new student record.
 */
app.post('/students', (req, res) => {
  const { studentId, name, address, grade } = req.body;

  // Validate fields
  const errors = validateStudent(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: errors.join(', ') });
  }

  const students = readStudents();

  // Check for duplicate Student ID
  const exists = students.find(s => s.studentId === studentId);
  if (exists) {
    return res.status(409).json({
      success: false,
      message: `Student ID "${studentId}" already exists`
    });
  }

  // Create new student object
  const newStudent = {
    studentId: String(studentId).trim(),
    name: String(name).trim(),
    address: String(address).trim(),
    grade: String(grade).trim(),
    createdAt: new Date().toISOString()
  };

  students.push(newStudent);

  if (writeStudents(students)) {
    res.status(201).json({
      success: true,
      message: 'Student added successfully',
      data: newStudent
    });
  } else {
    res.status(500).json({ success: false, message: 'Failed to save student data' });
  }
});

/**
 * GET /students
 * Fetch all student records.
 */
app.get('/students', (req, res) => {
  const students = readStudents();
  res.status(200).json({
    success: true,
    message: `Found ${students.length} student(s)`,
    data: students
  });
});

/**
 * GET /students/:id
 * Fetch one student by Student ID.
 */
app.get('/students/:id', (req, res) => {
  const students = readStudents();
  const student = students.find(s => s.studentId === req.params.id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: `Student with ID "${req.params.id}" not found`
    });
  }

  res.status(200).json({
    success: true,
    message: 'Student found',
    data: student
  });
});

/**
 * PUT /students/:id
 * Update a student by Student ID.
 */
app.put('/students/:id', (req, res) => {
  const { name, address, grade } = req.body;

  // Validate fields (use existing ID from params)
  const errors = validateStudent({ studentId: req.params.id, ...req.body });
  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: errors.join(', ') });
  }

  const students = readStudents();
  const index = students.findIndex(s => s.studentId === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Student with ID "${req.params.id}" not found`
    });
  }

  // Update fields (keep original studentId and createdAt)
  students[index] = {
    ...students[index],
    name: String(name).trim(),
    address: String(address).trim(),
    grade: String(grade).trim(),
    updatedAt: new Date().toISOString()
  };

  if (writeStudents(students)) {
    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: students[index]
    });
  } else {
    res.status(500).json({ success: false, message: 'Failed to update student data' });
  }
});

/**
 * DELETE /students/:id
 * Delete a student by Student ID.
 */
app.delete('/students/:id', (req, res) => {
  const students = readStudents();
  const index = students.findIndex(s => s.studentId === req.params.id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Student with ID "${req.params.id}" not found`
    });
  }

  const deleted = students.splice(index, 1)[0];

  if (writeStudents(students)) {
    res.status(200).json({
      success: true,
      message: 'Student deleted successfully',
      data: deleted
    });
  } else {
    res.status(500).json({ success: false, message: 'Failed to delete student data' });
  }
});

// ─── Start Server ────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅ Student CRUD API Server running at http://localhost:${PORT}`);
  console.log(`📁 Data file: ${DATA_FILE}`);
  console.log(`🌐 Frontend:  http://localhost:${PORT}\n`);
});
