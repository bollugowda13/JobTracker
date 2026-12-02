
const Application = require('../models/applicationModel');

// 1. Create a new application
async function createApplication(req, res) {
  try {
    const { company, role, status, applied_date, notes } = req.body;

    if (!company || !role || !applied_date) {
      return res.status(400).json({
        message: 'Company, role and applied date are required.'
      });
    }

    const applicationId = await Application.createApplication({
      user_id: req.user.id,
      company,
      role,
      status,
      applied_date,
      notes
    });

    res.status(201).json({
      message: 'Job application added successfully!',
      applicationId
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Failed to add job application.'
    });
  }
}

// 2. Get all applications
async function getApplications(req, res) {
  try {
    const applications = await Application.getApplicationsByUser(req.user.id);

    res.status(200).json(applications);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Failed to fetch applications.'
    });
  }
}

// 3. Get one application
async function getApplicationById(req, res) {
  try {
    const application = await Application.getApplicationById(
      req.params.id,
      req.user.id
    );

    if (!application) {
      return res.status(404).json({
        message: 'Application not found.'
      });
    }

    res.status(200).json(application);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Failed to fetch application.'
    });
  }
}

// 4. Update an application
async function updateApplication(req, res) {
  try {
    const { company, role, status, applied_date, notes } = req.body;

    if (!company || !role || !status || !applied_date) {
      return res.status(400).json({
        message: 'Company, role, status and applied date are required.'
      });
    }

    const affectedRows = await Application.updateApplication(
      req.params.id,
      req.user.id,
      { company, role, status, applied_date, notes }
    );

    if (affectedRows === 0) {
      return res.status(404).json({
        message: 'Application not found.'
      });
    }

    res.status(200).json({
      message: 'Application updated successfully!'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Failed to update application.'
    });
  }
}

// 5. Delete an application
async function deleteApplication(req, res) {
  try {
    const affectedRows = await Application.deleteApplication(
      req.params.id,
      req.user.id
    );

    if (affectedRows === 0) {
      return res.status(404).json({
        message: 'Application not found.'
      });
    }

    res.status(200).json({
      message: 'Application deleted successfully!'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Failed to delete application.'
    });
  }
}

module.exports = {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication
};
