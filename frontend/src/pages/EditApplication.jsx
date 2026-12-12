import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../api';

function EditApplication() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState('Applied');
  const [appliedDate, setAppliedDate] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApplication = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await API.get(`/applications/${id}`);
        const application = response.data;

        setCompany(application.company || '');
        setRole(application.role || '');
        setStatus(application.status || 'Applied');
        setAppliedDate(
          String(application.applied_date || '').slice(0, 10)
        );
        setNotes(application.notes || '');
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load this application.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplication();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      await API.put(`/applications/${id}`, {
        company,
        role,
        status,
        applied_date: appliedDate,
        notes
      });

      alert('Application updated successfully!');
      navigate('/dashboard');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to update application.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p>Loading application...</p>;
  }

  if (error && !company && !role) {
    return (
      <div>
        <p style={{ color: 'red' }}>{error}</p>
        <button onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1>Edit Job Application</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Company Name</label><br />
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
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
          />
        </div>

        <br />

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save Changes'}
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

export default EditApplication;
