// const express = require('express');
// const cors = require('cors');
// const helmet = require('helmet');
// const rateLimit = require('express-rate-limit');
// require('dotenv').config();

// const authRoutes = require('./routes/auth');
// const studentRoutes = require('./routes/students');
// const staffRoutes = require('./routes/staff');
// const dashboardRoutes = require('./routes/dashboard');

// const app = express();
// const PORT = process.env.PORT || 5000;

// // Security middleware
// app.use(helmet());
// app.use(cors({
//   origin: process.env.FRONTEND_URL || 'http://localhost:4200',
//   credentials: true
// }));

// // Rate limiting
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutes
//   max: 100 // limit each IP to 100 requests per windowMs
// });
// app.use(limiter);

// // Body parsing middleware
// app.use(express.json({ limit: '10mb' }));
// app.use(express.urlencoded({ extended: true }));

// // Routes
// app.use('/api/auth', authRoutes);
// app.use('/api/students', studentRoutes);
// app.use('/api/staff', staffRoutes);
// app.use('/api/dashboard', dashboardRoutes);

// // Health check endpoint
// app.get('/api/health', (req, res) => {
//   res.status(200).json({ 
//     status: 'OK', 
//     message: 'Student Mentoring System API is running',
//     timestamp: new Date().toISOString()
//   });
// });

// // Error handling middleware
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).json({ 
//     error: 'Something went wrong!',
//     message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
//   });
// });

// // 404 handler
// app.use('*', (req, res) => {
//   res.status(404).json({ error: 'API endpoint not found' });
// });

// app.listen(PORT, () => {
//   console.log(`🚀 Student Mentoring System API running on port ${PORT}`);
//   console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
// });

// module.exports = app;


const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const multer = require('multer');

const studentRoutes = require('./routes/students');
const staffRoutes = require('./routes/staff');
const dashboardRoutes = require('./routes/dashboard');
const { pool } = require('./config/database');  // adjust path if needed
const uploadRouter = require('./routes/students'); // adjust path if needed
const path = require('path');





const app = express();
const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


const upload = multer({ dest: 'uploads/' });

app.post('/api/upload/:type', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  res.json({ filePath: `/uploads/${req.file.filename}` });
});

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:4200',
  credentials: true
}));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use(limiter);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Authentication routes (register & login)
// const authRouter = express.Router();
const authRouter = require('./routes/auth'); // Or correct relative path
const saltRounds = 10;

// Import your DB pool (adjust the path as necessary)
// const { Pool } = require('pg');
// const pool = new Pool({
//   // your DB config here or use env vars
// });


authRouter.post('/staff-register', async (req, res) => {
  const { name, email, password, year_assigned, is_hod } = req.body;

  try {
    if (!name || !email || !password || !year_assigned) {
      return res.status(400).json({ error: "All required fields must be provided" });
    }

    const hashed = await bcrypt.hash(password, saltRounds);

    const query = `
      INSERT INTO staff (name, email, password_hash, year_assigned, is_hod, created_at, updated_at)
      VALUES ($1, $2, $3, $4, $5, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
      RETURNING staff_id
    `;
    const values = [name, email, hashed, Number(year_assigned), is_hod];

    console.log("Registering staff:", values); // ✅ Debug log

    const result = await pool.query(query, values);

    res.status(201).json({ message: 'Staff registered', staffId: result.rows[0].staff_id });
  } catch (err) {
    console.error("❌ Registration error:", err);
    res.status(400).json({ error: err.message });
  }
});

authRouter.post('/staff-login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query('SELECT * FROM staff WHERE email=$1', [email]);
    if (result.rows.length === 0)
      return res.status(401).json({ error: 'Invalid email or password' });

    const staff = result.rows[0];
    const match = await bcrypt.compare(password, staff.password_hash);
    if (!match)
      return res.status(401).json({ error: 'Invalid email or password' });

    const token = jwt.sign(
      { staffId: staff.staff_id, email: staff.email, name: staff.name, isHod: staff.is_hod },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({ token, message: 'Login successful' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Token missing' });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Token invalid or expired' });

    req.user = user;
    next();
  });
}

// Example of protected route inside auth router (if needed)
authRouter.get('/profile', authenticateToken, async (req, res) => {
  try {
    const { staffId } = req.user;
    const result = await pool.query(
      'SELECT staff_id, name, email, year_assigned, is_hod, created_at FROM staff WHERE staff_id=$1',
      [staffId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.use('/api/auth', authRouter);
app.use('/api/students', studentRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Student Mentoring System API is running',
    timestamp: new Date().toISOString()
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

app.use('*', (req, res) => {
  res.status(404).json({ error: 'API endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Student Mentoring System API running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
console.log('DB_PASSWORD:', process.env.DB_PASSWORD, typeof process.env.DB_PASSWORD);
console.log('JWT_SECRET:', process.env.JWT_SECRET, typeof process.env.JWT_SECRET);
