import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import api from '../../../utils/axios';

const AllReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setError('');
      const res = await api.get('/reviews');
      setReviews(res.data);
    } catch (error) {
      console.error(error);
      setError(error?.response?.data?.message || 'Failed to fetch reviews');
    } finally {
      setLoading(false);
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
        await fetchReviews();
        Swal.fire('Deleted!', 'The review has been deleted.', 'success');
      } catch (error) {
        Swal.fire(
          'Error',
          error?.response?.data?.message || 'Error deleting review',
          'error'
        );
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
        <h1 className="text-2xl sm:text-3xl font-bold">All Reviews</h1>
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

      <div className="space-y-4">
        {reviews.length === 0 && !loading ? (
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body text-center">
              <p className="text-gray-500">No reviews found</p>
            </div>
          </div>
        ) : (
          reviews.map((review) => (
            <div key={review._id} className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full sm:w-auto">
                    <div className="avatar">
                      <div className="w-12 rounded-full">
                        <img src={review.userImage || 'https://ui-avatars.com/api/?name=' + review.userName} alt={review.userName} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{review.userName}</h3>
                      <p className="text-sm text-gray-500">{review.userEmail}</p>
                      <div className="rating rating-sm mt-1">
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
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(review._id)}
                    className="btn btn-sm btn-error"
                  >
                    Delete
                  </button>
                </div>
                <p className="mt-2">{review.reviewComment}</p>
                <div className="text-sm text-gray-500 mt-2">
                  <p>Scholarship: {review.scholarshipId?.scholarshipName || review.universityName}</p>
                  <p>Date: {new Date(review.reviewDate).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AllReviews;

