import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import api from '../../../utils/axios';

const MyApplications = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await api.get('/applications/my-applications');
      setApplications(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (appId) => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This application will be permanently deleted.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    }).then(async (result) => {
      if (!result.isConfirmed) return;

      try {
        await api.delete(`/applications/${appId}`);
        fetchApplications();
        Swal.fire('Deleted!', 'The application has been deleted.', 'success');
      } catch (error) {
        Swal.fire(
          'Error',
          error.response?.data?.message || 'Error deleting application',
          'error'
        );
      }
    });
  };

  const handlePay = (appId) => {
    navigate(`/checkout/${appId}`);
  };

  const openDetailsModal = (app) => {
    setSelectedApp(app);
    setShowDetailsModal(true);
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
        <h1 className="text-2xl sm:text-3xl font-bold">My Applications</h1>
        <Link to="/" className="btn btn-primary btn-sm sm:btn-md">
          Home
        </Link>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>Scholarship</th>
              <th>University</th>
              <th>Status</th>
              <th>Payment</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-8">
                  No applications found
                </td>
              </tr>
            ) : (
              applications.map((app) => (
                <tr key={app._id}>
                  <td>{app.scholarshipId?.scholarshipName || 'N/A'}</td>
                  <td>{app.universityName}</td>
                  <td>
                    <span className={`badge ${
                      app.applicationStatus === 'completed' ? 'badge-success' :
                      app.applicationStatus === 'processing' ? 'badge-warning' :
                      app.applicationStatus === 'rejected' ? 'badge-error' :
                      'badge-info'
                    }`}>
                      {app.applicationStatus}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${app.paymentStatus === 'paid' ? 'badge-success' : 'badge-error'}`}>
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
                        Details
                      </button>
                      {app.applicationStatus === 'pending' && (
                        <>
                          <button
                            onClick={() => setShowEditModal(true)}
                            className="btn btn-sm btn-warning"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(app._id)}
                            className="btn btn-sm btn-error"
                          >
                            Delete
                          </button>
                        </>
                      )}
                      {app.paymentStatus === 'unpaid' && (
                        <button
                          onClick={() => handlePay(app._id)}
                          className="btn btn-sm btn-primary"
                        >
                          Pay
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {applications.length === 0 ? (
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body text-center">
              <p className="text-gray-500">No applications found</p>
            </div>
          </div>
        ) : (
          applications.map((app) => (
            <div key={app._id} className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h3 className="card-title text-lg">{app.scholarshipId?.scholarshipName || 'N/A'}</h3>
                <div className="space-y-2 text-sm">
                  <p><strong>University:</strong> {app.universityName}</p>
                  <div className="flex items-center gap-2">
                    <strong>Status:</strong>
                    <span className={`badge ${
                      app.applicationStatus === 'completed' ? 'badge-success' :
                      app.applicationStatus === 'processing' ? 'badge-warning' :
                      app.applicationStatus === 'rejected' ? 'badge-error' :
                      'badge-info'
                    }`}>
                      {app.applicationStatus}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <strong>Payment:</strong>
                    <span className={`badge ${app.paymentStatus === 'paid' ? 'badge-success' : 'badge-error'}`}>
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
                      Details
                    </button>
                    {app.applicationStatus === 'pending' && (
                      <>
                        <button
                          onClick={() => setShowEditModal(true)}
                          className="btn btn-sm btn-warning"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(app._id)}
                          className="btn btn-sm btn-error"
                        >
                          Delete
                        </button>
                      </>
                    )}
                    {app.paymentStatus === 'unpaid' && (
                      <button
                        onClick={() => handlePay(app._id)}
                        className="btn btn-sm btn-primary"
                      >
                        Pay
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Details Modal */}
      {showDetailsModal && selectedApp && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-2xl w-full mx-4">
            <h3 className="font-bold text-lg mb-4">Application Details</h3>
            <div className="space-y-2">
              <p><strong>Scholarship:</strong> {selectedApp.scholarshipId?.scholarshipName || 'N/A'}</p>
              <p><strong>University:</strong> {selectedApp.universityName}</p>
              <p><strong>Degree:</strong> {selectedApp.degree}</p>
              <p><strong>Category:</strong> {selectedApp.scholarshipCategory}</p>
              <p><strong>Application Fee:</strong> ${selectedApp.applicationFees}</p>
              <p><strong>Service Charge:</strong> ${selectedApp.serviceCharge}</p>
              <p><strong>Total:</strong> ${selectedApp.applicationFees + selectedApp.serviceCharge}</p>
              <p><strong>Status:</strong> {selectedApp.applicationStatus}</p>
              <p><strong>Payment Status:</strong> {selectedApp.paymentStatus}</p>
              {selectedApp.feedback && (
                <p><strong>Feedback:</strong> {selectedApp.feedback}</p>
              )}
              <p><strong>Date:</strong> {new Date(selectedApp.applicationDate).toLocaleDateString()}</p>
            </div>
            <div className="modal-action">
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
    </div>
  );
};

export default MyApplications;

