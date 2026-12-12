const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');
const asyncHandler = require('../middleware/asyncHandler');

const {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication
} = require('../controllers/applicationController');

// All routes below require login
router.use(authMiddleware);

// Add a new job application
router.post('/', asyncHandler(createApplication));

// Get all job applications
router.get('/', asyncHandler(getApplications));

// Get one job application
router.get('/:id', asyncHandler(getApplicationById));

// Update an application
router.put('/:id', asyncHandler(updateApplication));

// Delete an application
router.delete('/:id', asyncHandler(deleteApplication));

module.exports = router;
