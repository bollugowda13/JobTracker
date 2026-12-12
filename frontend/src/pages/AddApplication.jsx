import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

function AddApplication() {
  const navigate = useNavigate();

  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState('Applied');
  const [appliedDate, setAppliedDate] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await API.post('/applications', {
        company,
        role,
        status,
        applied_date: appliedDate,
        notes
      });

      alert('Job application added successfully!');
      navigate('/dashboard');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to add application.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Add Job Application</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Company Name</label><br />
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Enter company name"
            required
          />
        </div>

        <br />

        <div>
          <label>Job Role</label><br />
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Enter job role"
            required
          />
        </div>

        <br />

        <div>
          <label>Application Status</label><br />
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
        </div>

        <br />

        <div>
          <label>Applied Date</label><br />
          <input
            type="date"
            value={appliedDate}
            onChange={(e) => setAppliedDate(e.target.value)}
            required
          />
        </div>

        <br />

        <div>
          <label>Notes</label><br />
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Enter additional notes"
          />
        </div>

        <br />

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add Application'}
        </button>

        <button
          type="button"
          onClick={() => navigate('/dashboard')}
          style={{ marginLeft: '10px' }}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default AddApplication;
