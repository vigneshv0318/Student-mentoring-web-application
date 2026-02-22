const express = require('express');
const db = require('../config/database');
const { authenticateToken, requireHOD } = require('../middleware/auth');

const router = express.Router();

// Get all staff (HOD only)
router.get('/', authenticateToken, requireHOD, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT staff_id, name, email, year_assigned, is_hod, created_at
       FROM staff 
       ORDER BY is_hod DESC, year_assigned, name`
    );

    res.json({
      staff: result.rows.map(staff => ({
        id: staff.staff_id,
        name: staff.name,
        email: staff.email,
        yearAssigned: staff.year_assigned,
        isHOD: staff.is_hod,
        createdAt: staff.created_at
      }))
    });
  } catch (error) {
    console.error('Error fetching staff:', error);
    res.status(500).json({ error: 'Failed to fetch staff' });
  }
});

// Get staff profile
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    const staffId = req.user.staffId;

    const result = await db.query(
      `SELECT staff_id, name, email, year_assigned, is_hod, created_at
       FROM staff 
       WHERE staff_id = $1`,
      [staffId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Staff profile not found' });
    }

    const staff = result.rows[0];
    res.json({
      profile: {
        id: staff.staff_id,
        name: staff.name,
        email: staff.email,
        yearAssigned: staff.year_assigned,
        isHOD: staff.is_hod,
        createdAt: staff.created_at
      }
    });
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

module.exports = router
