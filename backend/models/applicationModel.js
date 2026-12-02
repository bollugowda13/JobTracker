
const { pool } = require('../config/db');

// 1. Add a new job application
async function createApplication(applicationData) {
  const { user_id, company, role, status, applied_date, notes } = applicationData;

  const [result] = await pool.query(
    `INSERT INTO applications
    (user_id, company, role, status, applied_date, notes)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [user_id, company, role, status || 'Applied', applied_date, notes || null]
  );

  return result.insertId;
}

// 2. Get all applications belonging to one user
async function getApplicationsByUser(userId) {
  const [rows] = await pool.query(
    'SELECT * FROM applications WHERE user_id = ? ORDER BY created_at DESC',
    [userId]
  );

  return rows;
}

// 3. Get one application belonging to one user
async function getApplicationById(id, userId) {
  const [rows] = await pool.query(
    'SELECT * FROM applications WHERE id = ? AND user_id = ?',
    [id, userId]
  );

  return rows[0];
}

// 4. Update an application
async function updateApplication(id, userId, applicationData) {
  const { company, role, status, applied_date, notes } = applicationData;

  const [result] = await pool.query(
    `UPDATE applications
    SET company = ?, role = ?, status = ?, applied_date = ?, notes = ?
    WHERE id = ? AND user_id = ?`,
    [company, role, status, applied_date, notes || null, id, userId]
  );

  return result.affectedRows;
}

// 5. Delete an application
async function deleteApplication(id, userId) {
  const [result] = await pool.query(
    'DELETE FROM applications WHERE id = ? AND user_id = ?',
    [id, userId]
  );

  return result.affectedRows;
}

module.exports = {
  createApplication,
  getApplicationsByUser,
  getApplicationById,
  updateApplication,
  deleteApplication
};
