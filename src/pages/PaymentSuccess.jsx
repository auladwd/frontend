import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/axios';

const PaymentSuccess = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const sessionId = searchParams.get('session_id');
    if (sessionId) {
      // Verify the session with backend
      setVerifying(true);
      (async () => {
        try {
          const res = await api.get(
            `/payment/verify?session_id=${encodeURIComponent(sessionId)}`
          );
          if (res.data && res.data.success) {
            setVerified(true);
            // Remove session_id from URL
            navigate('/payment/success', { replace: true });
          } else {
            setError('Payment verification failed');
            console.error('Verification failed', res.data);
          }
        } catch (err) {
          setError('Error verifying payment. Please contact support if payment was completed.');
          console.error('Error verifying Stripe session', err);
        } finally {
          setVerifying(false);
        }
      })();
    } else {
      // No session_id, assume already verified or direct navigation
      setVerified(true);
    }
  }, [searchParams, navigate]);

  if (verifying) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200">
        <div className="card w-full max-w-md shadow-2xl bg-base-100">
          <div className="card-body text-center">
            <span className="loading loading-spinner loading-lg"></span>
            <p className="mt-4">Verifying your payment...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200">
        <div className="card w-full max-w-md shadow-2xl bg-base-100">
          <div className="card-body text-center">
            <div className="text-6xl mb-4">⚠️</div>
            <h2 className="card-title text-3xl justify-center text-warning">Verification Issue</h2>
            <p className="mt-4">{error}</p>
            <div className="card-actions justify-center mt-6">
              <Link to={`/dashboard/${user?.role?.toLowerCase()}`} className="btn btn-primary">
                Go to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card w-full max-w-md shadow-2xl bg-base-100">
        <div className="card-body text-center">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="card-title text-3xl justify-center text-success">Payment Successful!</h2>
          <p className="mt-4">Your application has been submitted successfully.</p>
          <div className="card-actions justify-center mt-6">
            <Link to={`/dashboard/${user?.role?.toLowerCase()}`} className="btn btn-primary">
              Go to Dashboard
            </Link>
            <Link to="/scholarships" className="btn btn-outline">
              Browse More Scholarships
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;

