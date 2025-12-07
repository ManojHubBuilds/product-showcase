const express = require('express');
const router = express.Router();
const enquiriesController = require('../controllers/enquiriesController');
const adminAuth = require('../middleware/adminAuth');

// POST /api/enquiries
router.post('/', enquiriesController.createEnquiry);

// GET /api/enquiries (admin)
router.get('/', adminAuth, enquiriesController.listEnquiries);

module.exports = router;
