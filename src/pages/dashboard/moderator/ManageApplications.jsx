import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../../utils/axios';

const ManageApplications = () => {
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setError('');
      const res = await api.get('/applications');
      setApplications(res.data);
    } catch (error) {
      console.error(error);
      setError(error?.response?.data?.message || 'Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (appId, newStatus) => {
    try {
      await api.patch(`/applications/${appId}/status`, {
        applicationStatus: newStatus,
      });
      await fetchApplications();
      setShowDetailsModal(false);
    } catch (error) {
      alert(error?.response?.data?.message || 'Error updating status');
    }
  };

  const handleFeedbackSubmit = async () => {
    if (!selectedApp) return;

    try {
      await api.patch(`/applications/${selectedApp._id}/feedback`, {
        feedback,
      });
      await fetchApplications();
      setShowFeedbackModal(false);
      setFeedback('');
      setSelectedApp(null);
    } catch (error) {
      alert(error?.response?.data?.message || 'Error adding feedback');
    }
  };

  const openDetailsModal = app => {
    setSelectedApp(app);
    setStatus(app.applicationStatus);
    setShowDetailsModal(true);
  };

  const openFeedbackModal = app => {
    setSelectedApp(app);
    setFeedback(app.feedback || '');
    setShowFeedbackModal(true);
  };

  if (loading) {
    return (
      <div className="flex justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">Manage Applications</h1>
        <Link to="/" className="btn btn-primary btn-sm sm:btn-md">
          Home
        </Link>
      </div>

      {error && (
        <div className="alert alert-error mb-4">
          <span>{error}</span>
          <button
            className="btn btn-sm btn-ghost"
            onClick={() => setError('')}
          >
            ✕
          </button>
        </div>
      )}

      {applications.length === 0 && !loading ? (
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body text-center">
            <p className="text-gray-500">No applications found</p>
          </div>
        </div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>University</th>
                  <th>Scholarship</th>
                  <th>Status</th>
                  <th>Payment</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map(app => (
                <tr key={app._id}>
                  <td>{app.userName}</td>
                  <td>{app.universityName}</td>
                  <td>{app.scholarshipId?.scholarshipName || 'N/A'}</td>
                  <td>
                    <span
                      className={`badge ${
                        app.applicationStatus === 'completed'
                          ? 'badge-success'
                          : app.applicationStatus === 'processing'
                          ? 'badge-warning'
                          : app.applicationStatus === 'rejected'
                          ? 'badge-error'
                          : 'badge-info'
                      }`}
                    >
                      {app.applicationStatus}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        app.paymentStatus === 'paid'
                          ? 'badge-success'
                          : 'badge-error'
                      }`}
                    >
                      {app.paymentStatus}
                    </span>
                  </td>
                  <td>{new Date(app.applicationDate).toLocaleDateString()}</td>
                  <td>
                    <div className="flex gap-2">
                      <button
                        onClick={() => openDetailsModal(app)}
                        className="btn btn-sm btn-info"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => openFeedbackModal(app)}
                        className="btn btn-sm btn-secondary"
                      >
                        Add Feedback
                      </button>
                    </div>
                  </td>
                </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {applications.map(app => (
              <div key={app._id} className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <h3 className="card-title text-lg">{app.userName}</h3>
                  <div className="space-y-2 text-sm">
                    <p><strong>University:</strong> {app.universityName}</p>
                    <p><strong>Scholarship:</strong> {app.scholarshipId?.scholarshipName || 'N/A'}</p>
                    <div className="flex items-center gap-2">
                      <strong>Status:</strong>
                      <span
                        className={`badge ${
                          app.applicationStatus === 'completed'
                            ? 'badge-success'
                            : app.applicationStatus === 'processing'
                            ? 'badge-warning'
                            : app.applicationStatus === 'rejected'
                            ? 'badge-error'
                            : 'badge-info'
                        }`}
                      >
                        {app.applicationStatus}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <strong>Payment:</strong>
                      <span
                        className={`badge ${
                          app.paymentStatus === 'paid'
                            ? 'badge-success'
                            : 'badge-error'
                        }`}
                      >
                        {app.paymentStatus}
                      </span>
                    </div>
                    <p><strong>Date:</strong> {new Date(app.applicationDate).toLocaleDateString()}</p>
                  </div>
                  <div className="card-actions justify-end mt-4">
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => openDetailsModal(app)}
                        className="btn btn-sm btn-info"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => openFeedbackModal(app)}
                        className="btn btn-sm btn-secondary"
                      >
                        Add Feedback
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Details Modal */}
      {showDetailsModal && selectedApp && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-2xl w-full mx-4">
            <h3 className="font-bold text-lg mb-4">Application Details</h3>
            <div className="space-y-2 mb-4">
              <p>
                <strong>Student:</strong> {selectedApp.userName}
              </p>
              <p>
                <strong>Email:</strong> {selectedApp.userEmail}
              </p>
              <p>
                <strong>University:</strong> {selectedApp.universityName}
              </p>
              <p>
                <strong>Scholarship:</strong>{' '}
                {selectedApp.scholarshipId?.scholarshipName || 'N/A'}
              </p>
              <p>
                <strong>Degree:</strong> {selectedApp.degree}
              </p>
              <p>
                <strong>Category:</strong> {selectedApp.scholarshipCategory}
              </p>
              <p>
                <strong>Application Fee:</strong> ${selectedApp.applicationFees}
              </p>
              <p>
                <strong>Service Charge:</strong> ${selectedApp.serviceCharge}
              </p>
              <p>
                <strong>Current Status:</strong> {selectedApp.applicationStatus}
              </p>
              {selectedApp.feedback && (
                <p>
                  <strong>Feedback:</strong> {selectedApp.feedback}
                </p>
              )}
            </div>
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text">Update Status</span>
              </label>
              <select
                className="select select-bordered"
                value={status}
                onChange={e => setStatus(e.target.value)}
              >
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div className="modal-action">
              <button
                onClick={() => handleStatusUpdate(selectedApp._id, status)}
                className="btn btn-primary"
              >
                Update Status
              </button>
              <button
                onClick={() => {
                  setShowDetailsModal(false);
                  setSelectedApp(null);
                }}
                className="btn"
              >
                Close
              </button>
            </div>
          </div>
        </dialog>
      )}

      {/* Feedback Modal */}
      {showFeedbackModal && selectedApp && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-2xl w-full mx-4">
            <h3 className="font-bold text-lg mb-4">Add Feedback</h3>
            <div className="form-control">
              <textarea
                className="textarea textarea-bordered"
                placeholder="Enter feedback..."
                value={feedback}
                onChange={e => setFeedback(e.target.value)}
                rows={5}
              />
            </div>
            <div className="modal-action">
              <button
                onClick={handleFeedbackSubmit}
                className="btn btn-primary"
              >
                Submit Feedback
              </button>
              <button
                onClick={() => {
                  setShowFeedbackModal(false);
                  setSelectedApp(null);
                  setFeedback('');
                }}
                className="btn"
              >
                Cancel
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
};

export default ManageApplications;
