const Application = require('../models/applicationModel');

// Helper to create validation errors
function validationError(message) {
    const error = new Error(message);
    error.statusCode = 400;
    return error;
}

// Allowed application statuses
const ALLOWED_STATUSES = [
    'Applied',
    'Interview',
    'Offer',
    'Rejected',
    'Wishlist'
];

// Validate application ID
function validateId(id) {
    if (!/^[1-9]\d*$/.test(id)) {
        throw validationError('Invalid application ID.');
    }

    return Number(id);
}

// Validate application fields
function validateApplication(data, isUpdate = false) {
    const { company, role, status, applied_date, notes } = data;

    // Required fields
    if (!company || !role || !applied_date) {
        throw validationError(
            'Company, role and applied date are required.'
        );
    }

    // Check field types
    if (
        typeof company !== 'string' ||
        typeof role !== 'string' ||
        typeof applied_date !== 'string'
    ) {
        throw validationError('Invalid field data types.');
    }

    const cleanCompany = company.trim();
    const cleanRole = role.trim();

    // Company validation
    if (!cleanCompany) {
        throw validationError('Company name cannot be empty.');
    }

    if (cleanCompany.length > 255) {
        throw validationError(
            'Company name cannot exceed 255 characters.'
        );
    }

    // Role validation
    if (!cleanRole) {
        throw validationError('Job role cannot be empty.');
    }

    if (cleanRole.length > 255) {
        throw validationError(
            'Job role cannot exceed 255 characters.'
        );
    }

    // Status validation
    const cleanStatus = status || 'Applied';

    if (typeof cleanStatus !== 'string') {
        throw validationError('Invalid application status.');
    }

    if (!ALLOWED_STATUSES.includes(cleanStatus)) {
        throw validationError(
            'Invalid status. Allowed statuses: ' +
            ALLOWED_STATUSES.join(', ')
        );
    }

    if (isUpdate && !status) {
        throw validationError('Application status is required.');
    }

    // Strict date validation (YYYY-MM-DD)
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

    if (!dateRegex.test(applied_date)) {
        throw validationError(
            'Applied date must be in YYYY-MM-DD format.'
        );
    }

    const parsedDate = new Date(applied_date);

    if (
        Number.isNaN(parsedDate.getTime()) ||
        parsedDate.toISOString().slice(0, 10) !== applied_date
    ) {
        throw validationError(
            'Please provide a valid applied date.'
        );
    }

    // Notes validation
    if (
        notes !== undefined &&
        notes !== null &&
        typeof notes !== 'string'
    ) {
        throw validationError('Notes must be text.');
    }

    return {
        company: cleanCompany,
        role: cleanRole,
        status: cleanStatus,
        applied_date,
        notes: notes ? notes.trim() : null
    };
}

// 1. Create a new application
async function createApplication(req, res) {
    const validatedData = validateApplication(req.body);

    const applicationId = await Application.createApplication({
        user_id: req.user.id,
        ...validatedData
    });

    res.status(201).json({
        message: 'Job application added successfully!',
        applicationId
    });
}

// 2. Get all applications
async function getApplications(req, res) {
    const applications = await Application.getApplicationsByUser(
        req.user.id
    );

    res.status(200).json(applications);
}

// 3. Get one application
async function getApplicationById(req, res) {
    const application = await Application.getApplicationById(
        validateId(req.params.id),
        req.user.id
    );

    if (!application) {
        const error = new Error('Application not found.');
        error.statusCode = 404;
        throw error;
    }

    res.status(200).json(application);
}

// 4. Update an application
async function updateApplication(req, res) {
    const validatedData = validateApplication(req.body, true);

    const affectedRows = await Application.updateApplication(
        validateId(req.params.id),
        req.user.id,
        validatedData
    );

    if (affectedRows === 0) {
        const error = new Error('Application not found.');
        error.statusCode = 404;
        throw error;
    }

    res.status(200).json({
        message: 'Job application updated successfully!'
    });
}

// 5. Delete an application
async function deleteApplication(req, res) {
    const affectedRows = await Application.deleteApplication(
        validateId(req.params.id),
        req.user.id
    );

    if (affectedRows === 0) {
        const error = new Error('Application not found.');
        error.statusCode = 404;
        throw error;
    }

    res.status(200).json({
        message: 'Job application deleted successfully!'
    });
}

module.exports = {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication
};
