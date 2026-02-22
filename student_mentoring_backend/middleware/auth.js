const jwt = require('jsonwebtoken');
const db = require('../config/database');

const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({ error: 'Access token required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Verify user still exists
    const result = await db.query(
      'SELECT staff_id, name, email, is_hod, year_assigned FROM staff WHERE staff_id = $1',
      [decoded.staffId]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'User not found' });
    }

    req.user = {
      staffId: result.rows[0].staff_id,
      name: result.rows[0].name,
      email: result.rows[0].email,
      isHOD: result.rows[0].is_hod,
      yearAssigned: result.rows[0].year_assigned
    };

    next();
  } catch (error) {
    console.error('Authentication error:', error);
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
};

const requireHOD = (req, res, next) => {
  if (!req.user.isHOD) {
    return res.status(403).json({ error: 'HOD access required' });
  }
  next();
};

module.exports = {
  authenticateToken,
  requireHOD
};