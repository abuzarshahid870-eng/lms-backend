const express = require('express');
const router = express.Router();
const {
  getAllCourses, getCourse, createCourse, updateCourse,
  deleteCourse, enrollCourse, rateCourse, addLecture
} = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getAllCourses);
router.get('/:id', getCourse);
router.post('/', protect, authorize('instructor', 'admin'), createCourse);
router.put('/:id', protect, authorize('instructor', 'admin'), updateCourse);
router.delete('/:id', protect, authorize('admin'), deleteCourse);
router.post('/:id/enroll', protect, enrollCourse);
router.post('/:id/rate', protect, rateCourse);
router.post('/:id/lectures', protect, authorize('instructor', 'admin'), addLecture);

module.exports = router;
