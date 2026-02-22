const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Staff Login
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    // Find staff member
    const result = await db.query(
      'SELECT * FROM staff WHERE email = $1',
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const staff = result.rows[0];

    // Verify password
    const validPassword = await bcrypt.compare(password, staff.password_hash);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT
    const token = jwt.sign(
      { 
        staffId: staff.staff_id,
        email: staff.email,
        isHOD: staff.is_hod 
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.json({
      token,
      user: {
        id: staff.staff_id,
        name: staff.name,
        email: staff.email,
        isHOD: staff.is_hod,
        yearAssigned: staff.year_assigned
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error during login' });
  }
});

// Staff Registration (Limited to 8 staff + 1 HOD)
router.post('/register', [
  body('name').isLength({ min: 2 }).trim(),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('yearAssigned').isIn([2, 3])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password, yearAssigned, isHOD = false } = req.body;

    // Check if email already exists
    const existingUser = await db.query(
      'SELECT email FROM staff WHERE email = $1',
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Check staff limit (8 staff + 1 HOD = 9 total)
    const staffCount = await db.query('SELECT COUNT(*) FROM staff');
    if (parseInt(staffCount.rows[0].count) >= 9) {
      return res.status(400).json({ error: 'Maximum staff limit reached' });
    }

    // Hash password
    const saltRounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Insert new staff member
    const result = await db.query(
      `INSERT INTO staff (name, email, password_hash, year_assigned, is_hod) 
       VALUES ($1, $2, $3, $4, $5) RETURNING staff_id, name, email, is_hod, year_assigned`,
      [name, email, hashedPassword, yearAssigned, isHOD]
    );

    const newStaff = result.rows[0];

    res.status(201).json({
      message: 'Staff member registered successfully',
      user: {
        id: newStaff.staff_id,
        name: newStaff.name,
        email: newStaff.email,
        isHOD: newStaff.is_hod,
        yearAssigned: newStaff.year_assigned
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Server error during registration' });
  }
});

// Student Login (Read-only access)
router.post('/student-login', [
  body('registerNum').isLength({ min: 5 }).trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { registerNum } = req.body;

    // Find student
    const result = await db.query(
      `SELECT s.*, st.name as staff_name 
       FROM students s 
       LEFT JOIN staff st ON s.staff_id = st.staff_id 
       WHERE s.register_num = $1`,
      [registerNum]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Student not found' });
    }

    const student = result.rows[0];

    res.json({
      student: {
        id: student.id,
        registerNum: student.register_num,
        name: student.name,
        year: student.year,
        mobileNum: student.mobile_num,
        cgpa: student.cgpa,
        noOfArrears: student.no_of_arrears,
        feedback: student.feedback,
        staffName: student.staff_name
      }
    });
  } catch (error) {
    console.error('Student login error:', error);
    res.status(500).json({ error: 'Server error during student login' });
  }
});

// Verify Token
router.get('/verify', authenticateToken, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;

   