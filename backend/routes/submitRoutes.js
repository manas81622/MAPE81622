// backend/routes/submitRoutes.js
const express = require('express');
const router = express.Router();
const submitController = require('../controllers/submitController');
const upload = require('../middleware/upload');

// This is your existing route for creating reports
router.post('/reports', upload.array('photos', 5), submitController.handleReportSubmission);

// 👇 ADD THIS NEW ROUTE for fetching all reports
router.get('/reports', submitController.getAllReports);

module.exports = router;