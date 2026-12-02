
import React, { useState } from 'react';
import API from '../api';

function EditApplication({ application, onUpdated, onCancel }) {
  const [company, setCompany] = useState(application.company);
  const [role, setRole] = useState(application.role);
  const [status, setStatus] = useState(application.status);
  const [appliedDate, setAppliedDate] = useState(
    String(application.applied_date).slice(0, 10)
  );
  const [notes, setNotes] = useState(application.notes || '');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await API.put(`/applications/${application.id}`, {
        company,
        role,
        status,
        applied_date: appliedDate,
        notes
      });

      alert('Application updated successfully!');
      onUpdated();
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to update application.'
      );
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Edit Application</h3>

      <input
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        placeholder="Company Name"
        required
      />

      <input
        value={role}
        onChange={(e) => setRole(e.target.value)}
        placeholder="Job Role"
        required
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
        <option value="Wishlist">Wishlist</option>
      </select>

      <input
        type="date"
        value={appliedDate}
        onChange={(e) => setAppliedDate(e.target.value)}
        required
      />

      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Notes"
      />

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <button type="submit">Save Changes</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}

export default EditApplication;
