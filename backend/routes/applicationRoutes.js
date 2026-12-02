
const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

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
router.post('/', createApplication);

// Get all job applications
router.get('/', getApplications);

// Get one job application
router.get('/:id', getApplicationById);

// Update a job application
router.put('/:id', updateApplication);

// Delete a job application
router.delete('/:id', deleteApplication);

module.exports = router;
