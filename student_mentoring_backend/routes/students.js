const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const { authenticateToken, requireHOD } = require('../middleware/auth');
const multer = require('multer');


const router = express.Router();

// Get multiple and single students routes (unchanged)...

// Add new student
router.post('/', [
  authenticateToken,
  body('registerNum').isLength({ min: 5 }).trim(),
  body('name').isLength({ min: 2 }).trim(),
  body('year').isIn([2, 3]),
  body('mobileNum').optional().isMobilePhone(),
  body('cgpa').isFloat({ min: 0, max: 10 }),
  body('noOfArrears').isInt({ min: 0 }),
  body('mark_10th').optional().isFloat({ min: 0, max: 100 }),
  body('mark_12th').optional().isFloat({ min: 0, max: 100 }),
  body('extracurricular_interested').optional().isBoolean(),
  body('feedback').optional(),
  body('course_completion_image').optional(),
  body('extracurricular_certificates_image').optional()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      registerNum, name, year, mobileNum, cgpa, noOfArrears, feedback,
      mark_10th, mark_12th, extracurricular_interested,
      course_completion_image, extracurricular_certificates_image
    } = req.body;
    const staffId = req.user.staffId;

    const existingStudent = await db.query(
      'SELECT register_num FROM students WHERE register_num = $1',
      [registerNum]
    );

    if (existingStudent.rows.length > 0) {
      return res.status(400).json({ error: 'Register number already exists' });
    }

    const result = await db.query(
      `INSERT INTO students 
      (register_num, name, year, mobile_num, cgpa, no_of_arrears, feedback, staff_id,
      mark_10th, mark_12th, extracurricular_interested,
      course_completion_image, extracurricular_certificates_image)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
      RETURNING *`,
      [registerNum, name, year, mobileNum, cgpa, noOfArrears, feedback, staffId,
       mark_10th, mark_12th, extracurricular_interested,
       course_completion_image, extracurricular_certificates_image]
    );

    const newStudent = result.rows[0];
    res.status(201).json({
      message: 'Student added successfully',
      student: {
        id: newStudent.id,
        registerNum: newStudent.register_num,
        name: newStudent.name,
        year: newStudent.year,
        mobileNum: newStudent.mobile_num,
        cgpa: parseFloat(newStudent.cgpa),
        noOfArrears: newStudent.no_of_arrears,
        feedback: newStudent.feedback,
        staffId: newStudent.staff_id,
        mark_10th: newStudent.mark_10th,
        mark_12th: newStudent.mark_12th,
        extracurricular_interested: newStudent.extracurricular_interested,
        course_completion_image: newStudent.course_completion_image,
        extracurricular_certificates_image: newStudent.extracurricular_certificates_image
      }
    });
  } catch (error) {
    console.error('Error adding student:', error);
    res.status(500).json({ error: 'Failed to add student' });
  }
});

// Update student
router.put('/:id', [
  authenticateToken,
  body('name').optional().isLength({ min: 2 }).trim(),
  body('mobileNum').optional().isMobilePhone(),
  body('cgpa').optional().isFloat({ min: 0, max: 10 }),
  body('noOfArrears').optional().isInt({ min: 0 }),
  body('feedback').optional().trim(),
  body('mark_10th').optional().isFloat({ min: 0, max: 100 }),
  body('mark_12th').optional().isFloat({ min: 0, max: 100 }),
  body('extracurricular_interested').optional().isBoolean(),
  body('course_completion_image').optional(),
  body('extracurricular_certificates_image').optional()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const studentId = req.params.id;
    const staffId = req.user.staffId;
    const isHOD = req.user.isHOD;
    const {
      name, mobileNum, cgpa, noOfArrears, feedback,
      mark_10th, mark_12th, extracurricular_interested,
      course_completion_image, extracurricular_certificates_image
    } = req.body;

    let checkQuery = 'SELECT * FROM students WHERE id = $1';
    let checkParams = [studentId];

    if (!isHOD) {
      checkQuery += ' AND staff_id = $2';
      checkParams.push(staffId);
    }

    const existingStudent = await db.query(checkQuery, checkParams);
    if (existingStudent.rows.length === 0) {
      return res.status(404).json({ error: 'Student not found or not authorized' });
    }

    const result = await db.query(
      `UPDATE students
       SET name = COALESCE($1, name),
           mobile_num = COALESCE($2, mobile_num),
           cgpa = COALESCE($3, cgpa),
           no_of_arrears = COALESCE($4, no_of_arrears),
           feedback = COALESCE($5, feedback),
           mark_10th = COALESCE($6, mark_10th),
           mark_12th = COALESCE($7, mark_12th),
           extracurricular_interested = COALESCE($8, extracurricular_interested),
           course_completion_image = COALESCE($9, course_completion_image),
           extracurricular_certificates_image = COALESCE($10, extracurricular_certificates_image),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $11
       RETURNING *`,
      [name, mobileNum, cgpa, noOfArrears, feedback,
       mark_10th, mark_12th, extracurricular_interested,
       course_completion_image, extracurricular_certificates_image,
       studentId]
    );

    const updatedStudent = result.rows[0];
    res.json({
      message: 'Student updated successfully',
      student: {
        id: updatedStudent.id,
        registerNum: updatedStudent.register_num,
        name: updatedStudent.name,
        year: updatedStudent.year,
        mobileNum: updatedStudent.mobile_num,
        cgpa: parseFloat(updatedStudent.cgpa),
        noOfArrears: updatedStudent.no_of_arrears,
        feedback: updatedStudent.feedback,
        staffId: updatedStudent.staff_id,
        mark_10th: updatedStudent.mark_10th,
        mark_12th: updatedStudent.mark_12th,
        extracurricular_interested: updatedStudent.extracurricular_interested,
        course_completion_image: updatedStudent.course_completion_image,
        extracurricular_certificates_image: updatedStudent.extracurricular_certificates_image
      }
    });
  } catch (error) {
    console.error('Error updating student:', error);
    res.status(500).json({ error: 'Failed to update student' });
  }
});


// Delete, get single student routes remain unchanged

// module.exports = router;




// const express = require('express');
// const { body, validationResult } = require('express-validator');
// const db = require('../config/database');
// const { authenticateToken, requireHOD } = require('../middleware/auth');

// const router = express.Router();

// Get students assigned to logged-in staff member
router.get('/my-students', authenticateToken, async (req, res) => {
  try {
    const staffId = req.user.staffId;
    const isHOD = req.user.isHOD;

    let query = `
      SELECT s.*, st.name as staff_name 
      FROM students s 
      LEFT JOIN staff st ON s.staff_id = st.staff_id
    `;
    let params = [];

    if (!isHOD) {
      query += ' WHERE s.staff_id = $1';
      params = [staffId];
    }

    query += ' ORDER BY s.year, s.name';

    const result = await db.query(query, params);

    res.json({
      students: result.rows.map(student => ({
        id: student.id,
        registerNum: student.register_num,
        name: student.name,
        year: student.year,
        mobileNum: student.mobile_num,
        cgpa: parseFloat(student.cgpa),
        noOfArrears: student.no_of_arrears,
        feedback: student.feedback,
        staffId: student.staff_id,
        staffName: student.staff_name,
        mark_10th: student.mark_10th,
        mark_12th: student.mark_12th,
        course_completion_image: student.course_completion_image,
  extracurricular_certificates_image: student.extracurricular_certificates_image,
  extracurricular_interested: student.extracurricular_interested

      }))
    });
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// Get single student by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const studentId = req.params.id;
    const staffId = req.user.staffId;
    const isHOD = req.user.isHOD;

    let query = `
      SELECT s.*, st.name as staff_name 
      FROM students s 
      LEFT JOIN staff st ON s.staff_id = st.staff_id 
      WHERE s.id = $1
    `;
    let params = [studentId];

    if (!isHOD) {
      query += ' AND s.staff_id = $2';
      params.push(staffId);
    }

    const result = await db.query(query, params);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Student not found or not authorized' });
    }

    const student = result.rows[0];
    res.json({
      student: {
        id: student.id,
        registerNum: student.register_num,
        name: student.name,
        year: student.year,
        mobileNum: student.mobile_num,
        cgpa: parseFloat(student.cgpa),
        noOfArrears: student.no_of_arrears,
        feedback: student.feedback,
        staffId: student.staff_id,
        staffName: student.staff_name,
  mark_10th: student.mark_10th,
  mark_12th: student.mark_12th,
        course_completion_image: student.course_completion_image,
  extracurricular_certificates_image: student.extracurricular_certificates_image,
  extracurricular_interested: student.extracurricular_interested

      }
    });
  } catch (error) {
    console.error('Error fetching student:', error);
    res.status(500).json({ error: 'Failed to fetch student' });
  }
});

// // Add new student
// router.post('/', [
//   authenticateToken,
//   body('registerNum').isLength({ min: 5 }).trim(),
//   body('name').isLength({ min: 2 }).trim(),
//   body('year').isIn([2, 3]),
//   body('mobileNum').optional().isMobilePhone(),
//   body('cgpa').isFloat({ min: 0, max: 10 }),
//   body('noOfArrears').isInt({ min: 0 })
// ], async (req, res) => {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({ errors: errors.array() });
//     }

//     const { registerNum, name, year, mobileNum, cgpa, noOfArrears, feedback } = req.body;
//     const staffId = req.user.staffId;

//     // Check if register number already exists
//     const existingStudent = await db.query(
//       'SELECT register_num FROM students WHERE register_num = $1',
//       [registerNum]
//     );

//     if (existingStudent.rows.length > 0) {
//       return res.status(400).json({ error: 'Register number already exists' });
//     }

//     // Insert new student
//     const result = await db.query(
//       `INSERT INTO students (register_num, name, year, mobile_num, cgpa, no_of_arrears, feedback, staff_id)
//        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
//        RETURNING *`,
//       [registerNum, name, year, mobileNum, cgpa, noOfArrears, feedback, staffId]
//     );

//     const newStudent = result.rows[0];
//     res.status(201).json({
//       message: 'Student added successfully',
//       student: {
//         id: newStudent.id,
//         registerNum: newStudent.register_num,
//         name: newStudent.name,
//         year: newStudent.year,
//         mobileNum: newStudent.mobile_num,
//         cgpa: parseFloat(newStudent.cgpa),
//         noOfArrears: newStudent.no_of_arrears,
//         feedback: newStudent.feedback,
//         staffId: newStudent.staff_id
//       }
//     });
//   } catch (error) {
//     console.error('Error adding student:', error);
//     res.status(500).json({ error: 'Failed to add student' });
//   }
// });

// // Update student
// router.put('/:id', [
//   authenticateToken,
//   body('name').optional().isLength({ min: 2 }).trim(),
//   body('mobileNum').optional().isMobilePhone(),
//   body('cgpa').optional().isFloat({ min: 0, max: 10 }),
//   body('noOfArrears').optional().isInt({ min: 0 }),
//   body('feedback').optional().trim()
// ], async (req, res) => {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({ errors: errors.array() });
//     }

//     const studentId = req.params.id;
//     const staffId = req.user.staffId;
//     const isHOD = req.user.isHOD;
//     const { name, mobileNum, cgpa, noOfArrears, feedback } = req.body;

//     // Check if student exists and user has permission
//     let checkQuery = 'SELECT * FROM students WHERE id = $1';
//     let checkParams = [studentId];

//     if (!isHOD) {
//       checkQuery += ' AND staff_id = $2';
//       checkParams.push(staffId);
//     }

//     const existingStudent = await db.query(checkQuery, checkParams);
//     if (existingStudent.rows.length === 0) {
//       return res.status(404).json({ error: 'Student not found or not authorized' });
//     }

//     // Update student
//     const result = await db.query(
//       `UPDATE students 
//        SET name = COALESCE($1, name),
//            mobile_num = COALESCE($2, mobile_num),
//            cgpa = COALESCE($3, cgpa),
//            no_of_arrears = COALESCE($4, no_of_arrears),
//            feedback = COALESCE($5, feedback),
//            updated_at = CURRENT_TIMESTAMP
//        WHERE id = $6
//        RETURNING *`,
//       [name, mobileNum, cgpa, noOfArrears, feedback, studentId]
//     );

//     const updatedStudent = result.rows[0];
//     res.json({
//       message: 'Student updated successfully',
//       student: {
//         id: updatedStudent.id,
//         registerNum: updatedStudent.register_num,
//         name: updatedStudent.name,
//         year: updatedStudent.year,
//         mobileNum: updatedStudent.mobile_num,
//         cgpa: parseFloat(updatedStudent.cgpa),
//         noOfArrears: updatedStudent.no_of_arrears,
//         feedback: updatedStudent.feedback,
//         staffId: updatedStudent.staff_id
//       }
//     });
//   } catch (error) {
//     console.error('Error updating student:', error);
//     res.status(500).json({ error: 'Failed to update student' });
//   }
// });

// Delete student
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const studentId = req.params.id;
    const staffId = req.user.staffId;
    const isHOD = req.user.isHOD;

    // Check if student exists and user has permission
    let checkQuery = 'SELECT * FROM students WHERE id = $1';
    let checkParams = [studentId];

    if (!isHOD) {
      checkQuery += ' AND staff_id = $2';
      checkParams.push(staffId);
    }

    const existingStudent = await db.query(checkQuery, checkParams);
    if (existingStudent.rows.length === 0) {
      return res.status(404).json({ error: 'Student not found or not authorized' });
    }

    // Delete student
    await db.query('DELETE FROM students WHERE id = $1', [studentId]);

    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    console.error('Error deleting student:', error);
    res.status(500).json({ error: 'Failed to delete student' });
  }
});

// const upload = multer({ dest: 'uploads/' });

// router.post('/upload/:type', upload.single('file'), (req, res) => {
//   if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

//   // Example file URL, adjust as needed
//   const fileUrl = `/uploads/${req.file.filename}`;
//   res.json({ filePath: fileUrl });
// });


module.exports = router;