import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import api from '../../../utils/axios';

const ManageScholarships = () => {
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchScholarships();
  }, []);

  const fetchScholarships = async () => {
    try {
      const res = await api.get('/scholarships?limit=1000');
      setScholarships(res.data.scholarships);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = id => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'This scholarship will be permanently deleted.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    }).then(async (result) => {
      if (!result.isConfirmed) return;

      try {
        await api.delete(`/scholarships/${id}`);
        fetchScholarships();
        Swal.fire('Deleted!', 'The scholarship has been deleted.', 'success');
      } catch (error) {
        Swal.fire('Error', 'Error deleting scholarship', 'error');
      }
    });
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
        <h1 className="text-2xl sm:text-3xl font-bold">Manage Scholarships</h1>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Link to="/" className="btn btn-primary btn-sm sm:btn-md">
            Home
          </Link>
          <Link to="/dashboard/admin/add-scholarship" className="btn btn-primary btn-sm sm:btn-md">
            Add New Scholarship
          </Link>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>Scholarship Name</th>
              <th>University</th>
              <th>Country</th>
              <th>Degree</th>
              <th>Application Fee</th>
              <th>Deadline</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {scholarships.map(scholarship => (
              <tr key={scholarship._id}>
                <td>{scholarship.scholarshipName}</td>
                <td>{scholarship.universityName}</td>
                <td>{scholarship.universityCountry}</td>
                <td>{scholarship.degree}</td>
                <td>${scholarship.applicationFees}</td>
                <td>
                  {new Date(
                    scholarship.applicationDeadline
                  ).toLocaleDateString()}
                </td>
                <td>
                  <div className="flex gap-2">
                    <Link
                      to={`/scholarships/${scholarship._id}`}
                      className="btn btn-sm btn-info"
                    >
                      View
                    </Link>
                    <Link
                      to={`/dashboard/admin/edit-scholarship/${scholarship._id}`}
                      className="btn btn-sm btn-warning"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(scholarship._id)}
                      className="btn btn-sm btn-error"
                    >
                      Delete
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
        {scholarships.map(scholarship => (
          <div key={scholarship._id} className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-lg">{scholarship.scholarshipName}</h2>
              <div className="space-y-2 text-sm">
                <p><strong>University:</strong> {scholarship.universityName}</p>
                <p><strong>Country:</strong> {scholarship.universityCountry}</p>
                <p><strong>Degree:</strong> {scholarship.degree}</p>
                <p><strong>Application Fee:</strong> ${scholarship.applicationFees}</p>
                <p><strong>Deadline:</strong> {new Date(scholarship.applicationDeadline).toLocaleDateString()}</p>
              </div>
              <div className="card-actions justify-end mt-4">
                <div className="flex flex-wrap gap-2">
                  <Link
                    to={`/scholarships/${scholarship._id}`}
                    className="btn btn-sm btn-info"
                  >
                    View
                  </Link>
                  <Link
                    to={`/dashboard/admin/edit-scholarship/${scholarship._id}`}
                    className="btn btn-sm btn-warning"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(scholarship._id)}
                    className="btn btn-sm btn-error"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageScholarships;
