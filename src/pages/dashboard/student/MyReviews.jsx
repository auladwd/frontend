import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useAuth } from '../../../context/AuthContext';
import api from '../../../utils/axios';

const MyReviews = () => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedReview, setSelectedReview] = useState(null);
  const [formData, setFormData] = useState({
    scholarshipId: '',
    ratingPoint: 5,
    reviewComment: ''
  });
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
    fetchCompletedApplications();
  }, []);

  const fetchReviews = async () => {
    try {
      const res = await api.get('/reviews/my-reviews');
      setReviews(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCompletedApplications = async () => {
    try {
      const res = await api.get('/applications/my-applications');
      const completed = res.data.filter(app => app.applicationStatus === 'completed');
      setApplications(completed);
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddReview = async () => {
    if (!formData.scholarshipId || !formData.reviewComment) {
      alert('Please fill all fields');
      return;
    }

    try {
      await api.post('/reviews', formData);
      fetchReviews();
      setShowAddModal(false);
      setFormData({ scholarshipId: '', ratingPoint: 5, reviewComment: '' });
    } catch (error) {
      alert(error.response?.data?.message || 'Error adding review');
    }
  };

  const handleEditReview = async () => {
    if (!selectedReview || !formData.reviewComment) {
      return;
    }

    try {
      await api.put(`/reviews/${selectedReview._id}`, formData);
      fetchReviews();
      setShowEditModal(false);
      setSelectedReview(null);
      setFormData({ scholarshipId: '', ratingPoint: 5, reviewComment: '' });
    } catch (error) {
      alert('Error updating review');
    }
  };

  const handleDelete = (reviewId) => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You will not be able to recover this review!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    }).then(async (result) => {
      if (!result.isConfirmed) return;

      try {
        await api.delete(`/reviews/${reviewId}`);
        fetchReviews();
        Swal.fire('Deleted!', 'The review has been deleted.', 'success');
      } catch (error) {
        Swal.fire(
          'Error',
          error.response?.data?.message || 'Error deleting review',
          'error'
        );
      }
    });
  };

  const openEditModal = (review) => {
    setSelectedReview(review);
    setFormData({
      scholarshipId: review.scholarshipId._id || review.scholarshipId,
      ratingPoint: review.ratingPoint,
      reviewComment: review.reviewComment
    });
    setShowEditModal(true);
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
        <h1 className="text-2xl sm:text-3xl font-bold">My Reviews</h1>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Link to="/" className="btn btn-primary btn-sm sm:btn-md">
            Home
          </Link>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn btn-primary btn-sm sm:btn-md"
            disabled={applications.length === 0}
          >
            Add Review
          </button>
        </div>
      </div>

      {applications.length === 0 && (
        <div className="alert alert-info">
          <span>You need to have at least one completed application to add a review.</span>
        </div>
      )}

      <div className="space-y-4">
        {reviews.length === 0 ? (
          <p>No reviews yet</p>
        ) : (
          reviews.map((review) => (
            <div key={review._id} className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">
                      {review.scholarshipId?.scholarshipName || review.universityName}
                    </h3>
                    <div className="rating rating-sm mt-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <input
                          key={star}
                          type="radio"
                          className="mask mask-star-2 bg-orange-400"
                          checked={star === review.ratingPoint}
                          readOnly
                        />
                      ))}
                    </div>
                    <p className="mt-2">{review.reviewComment}</p>
                    <p className="text-sm text-gray-500 mt-2">
                      {new Date(review.reviewDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditModal(review)}
                      className="btn btn-sm btn-warning"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(review._id)}
                      className="btn btn-sm btn-error"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Review Modal */}
      {showAddModal && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-2xl w-full mx-4">
            <h3 className="font-bold text-lg mb-4">Add Review</h3>
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text">Scholarship</span>
              </label>
              <select
                className="select select-bordered"
                value={formData.scholarshipId}
                onChange={(e) => setFormData({ ...formData, scholarshipId: e.target.value })}
              >
                <option value="">Select Scholarship</option>
                {applications.map((app) => (
                  <option key={app._id} value={app.scholarshipId._id || app.scholarshipId}>
                    {app.scholarshipId?.scholarshipName || app.universityName}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text">Rating</span>
              </label>
              <div className="rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <input
                    key={star}
                    type="radio"
                    name="rating"
                    className="mask mask-star-2 bg-orange-400"
                    checked={star === formData.ratingPoint}
                    onChange={() => setFormData({ ...formData, ratingPoint: star })}
                  />
                ))}
              </div>
            </div>
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text">Comment</span>
              </label>
              <textarea
                className="textarea textarea-bordered"
                placeholder="Write your review..."
                value={formData.reviewComment}
                onChange={(e) => setFormData({ ...formData, reviewComment: e.target.value })}
                rows={4}
              />
            </div>
            <div className="modal-action">
              <button onClick={handleAddReview} className="btn btn-primary">
                Submit Review
              </button>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setFormData({ scholarshipId: '', ratingPoint: 5, reviewComment: '' });
                }}
                className="btn"
              >
                Cancel
              </button>
            </div>
          </div>
        </dialog>
      )}

      {/* Edit Review Modal */}
      {showEditModal && selectedReview && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-2xl w-full mx-4">
            <h3 className="font-bold text-lg mb-4">Edit Review</h3>
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text">Rating</span>
              </label>
              <div className="rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <input
                    key={star}
                    type="radio"
                    name="rating-edit"
                    className="mask mask-star-2 bg-orange-400"
                    checked={star === formData.ratingPoint}
                    onChange={() => setFormData({ ...formData, ratingPoint: star })}
                  />
                ))}
              </div>
            </div>
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text">Comment</span>
              </label>
              <textarea
                className="textarea textarea-bordered"
                value={formData.reviewComment}
                onChange={(e) => setFormData({ ...formData, reviewComment: e.target.value })}
                rows={4}
              />
            </div>
            <div className="modal-action">
              <button onClick={handleEditReview} className="btn btn-primary">
                Update Review
              </button>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setSelectedReview(null);
                  setFormData({ scholarshipId: '', ratingPoint: 5, reviewComment: '' });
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

export default MyReviews;

