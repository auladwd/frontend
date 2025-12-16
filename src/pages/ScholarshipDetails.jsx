import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/axios';

const ScholarshipDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [scholarship, setScholarship] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchScholarship();
    fetchReviews();
  }, [id]);

  const fetchScholarship = async () => {
    try {
      const res = await api.get(`/scholarships/${id}`);
      setScholarship(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await api.get(`/reviews/scholarship/${id}`);
      setReviews(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleApply = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const res = await api.post('/applications', { scholarshipId: id });
      navigate(`/checkout/${res.data.application._id}`);
    } catch (error) {
      alert(error.response?.data?.message || 'Error applying');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!scholarship) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-xl">Scholarship not found</p>
        <Link to="/scholarships" className="btn btn-primary mt-4">Back to Scholarships</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="card bg-base-100 shadow-xl">
            <figure>
              <img 
                src={scholarship.universityImage || 'https://via.placeholder.com/800'} 
                alt={scholarship.universityName}
                className="w-full h-96 object-cover"
              />
            </figure>
            <div className="card-body">
              <h1 className="card-title text-3xl">{scholarship.scholarshipName}</h1>
              <h2 className="text-2xl font-semibold">{scholarship.universityName}</h2>
              <p className="text-lg text-gray-600">
                {scholarship.universityCity}, {scholarship.universityCountry}
              </p>
              
              <div className="divider"></div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">World Rank</p>
                  <p className="text-xl font-bold">#{scholarship.universityWorldRank}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Degree</p>
                  <p className="text-xl font-bold">{scholarship.degree}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Category</p>
                  <p className="text-xl font-bold">{scholarship.scholarshipCategory}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Subject</p>
                  <p className="text-xl font-bold">{scholarship.subjectCategory}</p>
                </div>
              </div>

              <div className="divider"></div>

              <div>
                <p className="text-sm text-gray-500">Application Deadline</p>
                <p className="text-lg font-semibold">
                  {new Date(scholarship.applicationDeadline).toLocaleDateString()}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Application Fees</p>
                <p className="text-2xl font-bold">${scholarship.applicationFees}</p>
              </div>

              {scholarship.tuitionFees > 0 && (
                <div>
                  <p className="text-sm text-gray-500">Tuition Fees</p>
                  <p className="text-2xl font-bold">${scholarship.tuitionFees}</p>
                </div>
              )}

              <div>
                <p className="text-sm text-gray-500">Service Charge</p>
                <p className="text-lg font-semibold">${scholarship.serviceCharge}</p>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="card bg-base-100 shadow-xl mt-8">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">Reviews</h2>
              {reviews.length === 0 ? (
                <p>No reviews yet</p>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review._id} className="border-b pb-4">
                      <div className="flex items-center gap-4 mb-2">
                        <div className="avatar">
                          <div className="w-12 rounded-full">
                            <img src={review.userImage || 'https://ui-avatars.com/api/?name=' + review.userName} alt={review.userName} />
                          </div>
                        </div>
                        <div>
                          <p className="font-semibold">{review.userName}</p>
                          <div className="rating rating-sm">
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
                      <p className="text-gray-700">{review.reviewComment}</p>
                      <p className="text-sm text-gray-500 mt-2">
                        {new Date(review.reviewDate).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className="card bg-base-100 shadow-xl sticky top-4">
            <div className="card-body">
              <h3 className="card-title">Apply Now</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Application Fee</p>
                  <p className="text-2xl font-bold">${scholarship.applicationFees}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Service Charge</p>
                  <p className="text-xl font-semibold">${scholarship.serviceCharge}</p>
                </div>
                <div className="divider"></div>
                <div>
                  <p className="text-sm text-gray-500">Total</p>
                  <p className="text-3xl font-bold">
                    ${scholarship.applicationFees + scholarship.serviceCharge}
                  </p>
                </div>
                <button
                  onClick={handleApply}
                  className="btn btn-primary btn-block"
                >
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScholarshipDetails;

