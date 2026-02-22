const express = require('express');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get dashboard statistics
router.get('/stats', authenticateToken, async (req, res) => {
  try {
    const staffId = req.user.staffId;
    const isHOD = req.user.isHOD;

    let stats = {};

    if (isHOD) {
      // HOD sees all system statistics
      const totalStudents = await db.query('SELECT COUNT(*) FROM students');
      const totalStaff = await db.query('SELECT COUNT(*) FROM staff WHERE is_hod = false');
      const secondYearStudents = await db.query('SELECT COUNT(*) FROM students WHERE year = 2');
      const thirdYearStudents = await db.query('SELECT COUNT(*) FROM students WHERE year = 3');
      const avgCGPA = await db.query('SELECT AVG(cgpa) as avg_cgpa FROM students');
      const studentsWithArrears = await db.query('SELECT COUNT(*) FROM students WHERE no_of_arrears > 0');

      stats = {
        totalStudents: parseInt(totalStudents.rows[0].count),
        totalStaff: parseInt(totalStaff.rows[0].count),
        secondYearStudents: parseInt(secondYearStudents.rows[0].count),
        thirdYearStudents: parseInt(thirdYearStudents.rows[0].count),
        averageCGPA: parseFloat(avgCGPA.rows[0].avg_cgpa || 0).toFixed(2),
        studentsWithArrears: parseInt(studentsWithArrears.rows[0].count),
        role: 'HOD'
      };
    } else {
      // Staff sees only their assigned students' statistics
      const myStudents = await db.query('SELECT COUNT(*) FROM students WHERE staff_id = $1', [staffId]);
      const myAvgCGPA = await db.query('SELECT AVG(cgpa) as avg_cgpa FROM students WHERE staff_id = $1', [staffId]);
      const myStudentsWithArrears = await db.query('SELECT COUNT(*) FROM students WHERE staff_id = $1 AND no_of_arrears > 0', [staffId]);
      const yearAssigned = await db.query('SELECT year_assigned FROM staff WHERE staff_id = $1', [staffId]);

      stats = {
        myStudents: parseInt(myStudents.rows[0].count),
        averageCGPA: parseFloat(myAvgCGPA.rows[0].avg_cgpa || 0).toFixed(2),
        studentsWithArrears: parseInt(myStudentsWithArrears.rows[0].count),
        yearAssigned: yearAssigned.rows[0].year_assigned,
        role: 'Staff'
      };
    }

    res.json({ stats });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard statistics' });
  }
});

// Get performance analytics
router.get('/analytics', authenticateToken, async (req, res) => {
  try {
    const staffId = req.user.staffId;
    const isHOD = req.user.isHOD;

    let whereClause = '';
    let params = [];

    if (!isHOD) {
      whereClause = 'WHERE staff_id = $1';
      params = [staffId];
    }

    // CGPA distribution
    const cgpaDistribution = await db.query(`
      SELECT 
        CASE 
          WHEN cgpa >= 9.0 THEN 'Excellent (9.0+)'
          WHEN cgpa >= 8.0 THEN 'Very Good (8.0-8.9)'
          WHEN cgpa >= 7.0 THEN 'Good (7.0-7.9)'
          WHEN cgpa >= 6.0 THEN 'Average (6.0-6.9)'
          ELSE 'Below Average (<6.0)'
        END as grade_category,
        COUNT(*) as count
      FROM students ${whereClause}
      GROUP BY grade_category
      ORDER BY MIN(cgpa) DESC
    `, params);

    // Arrears analysis
    const arrearsAnalysis = await db.query(`
      SELECT 
        CASE 
          WHEN no_of_arrears = 0 THEN 'No Arrears'
          WHEN no_of_arrears <= 2 THEN '1-2 Arrears'
          WHEN no_of_arrears <= 5 THEN '3-5 Arrears'
          ELSE 'More than 5 Arrears'
        END as arrears_category,
        COUNT(*) as count
      FROM students ${whereClause}
      GROUP BY arrears_category
      ORDER BY MIN(no_of_arrears)
    `, params);

    // Year-wise distribution (HOD only)
    let yearDistribution = [];
    if (isHOD) {
      const yearDist = await db.query(`
        SELECT year, COUNT(*) as count
        FROM students
        GROUP BY year
        ORDER BY year
      `);
      yearDistribution = yearDist.rows;
    }

    res.json({
      analytics: {
        cgpaDistribution: cgpaDistribution.rows,
        arrearsAnalysis: arrearsAnalysis.rows,
        yearDistribution
      }
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ error: 'Failed to fetch analytics data' });
  }
});

module.exports = router