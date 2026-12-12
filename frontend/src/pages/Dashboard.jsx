import React, {
  useContext,
  useEffect,
  useState,
  useCallback
} from 'react';

import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../api';
import '../Dashboard.css';

function Dashboard() {
  const { user, token, logout } = useContext(AuthContext);

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const fetchApplications = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const response = await API.get('/applications', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setApplications(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load applications.'
      );
    } finally {
      setLoading(false);
    }
  }, [token]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this application?'
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/applications/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      alert('Application deleted successfully!');
      fetchApplications();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        'Unable to delete application.'
      );
    }
  };

  useEffect(() => {
    if (token) {
      fetchApplications();
    } else {
      setLoading(false);
    }
  }, [token, fetchApplications]);

  const filteredApplications = applications
    .filter((application) =>
      application.company
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
    .filter((application) =>
      statusFilter === 'All' ||
      application.status === statusFilter
    );

  return (
    <div className="dashboard">

      <h1>Job Tracker Dashboard</h1>

      <h2>Welcome, {user?.name}!</h2>

      <button onClick={logout}>Logout</button>

      <hr />

      <Link to="/add-application">
        <button>Add New Application</button>
      </Link>

      <hr />

      <h2>Your Job Applications</h2>

      <div className="statistics">

        <div className="stat-card">
          <h3>Total Applications</h3>
          <p>{applications.length}</p>
        </div>

        <div className="stat-card">
          <h3>Applied</h3>
          <p>
            {applications.filter(app => app.status === 'Applied').length}
          </p>
        </div>

        <div className="stat-card">
          <h3>Interviews</h3>
          <p>
            {applications.filter(app => app.status === 'Interview').length}
          </p>
        </div>

        <div className="stat-card">
          <h3>Offers</h3>
          <p>
            {applications.filter(app => app.status === 'Offer').length}
          </p>
        </div>

        <div className="stat-card">
          <h3>Rejected</h3>
          <p>
            {applications.filter(app => app.status === 'Rejected').length}
          </p>
        </div>

      </div>

      <br />

      <input
        type="text"
        placeholder="Search by company name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
      >
        <option value="All">All Applications</option>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
        <option value="Wishlist">Wishlist</option>
      </select>

      {loading && <p>Loading applications...</p>}

      {error && (
        <p style={{ color: 'red' }}>{error}</p>
      )}

      {!loading && !error && filteredApplications.length === 0 && (
        <p>No matching applications found.</p>
      )}

      {!loading && !error && filteredApplications.map((application) => (

        <div
          key={application.id}
          className="application-card"
        >

          <h3>{application.company}</h3>

          <p>Role: {application.role}</p>

          <p>Status: {application.status}</p>

          <p>
            Applied Date: {String(application.applied_date).slice(0, 10)}
          </p>

          <p>Notes: {application.notes}</p>

          <Link to={`/edit-application/${application.id}`}>
            <button>Edit</button>
          </Link>

          <button
            onClick={() => handleDelete(application.id)}
          >
            Delete
          </button>

        </div>

      ))}

    </div>
  );
}

export default Dashboard;
