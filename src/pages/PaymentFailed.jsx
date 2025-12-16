import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PaymentFailed = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card w-full max-w-md shadow-2xl bg-base-100">
        <div className="card-body text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="card-title text-3xl justify-center text-error">Payment Failed</h2>
          <p className="mt-4">Your payment could not be processed. Please try again.</p>
          <div className="card-actions justify-center mt-6">
            <Link to={`/dashboard/${user?.role?.toLowerCase()}`} className="btn btn-primary">
              Go to Dashboard
            </Link>
            <button onClick={() => navigate(-1)} className="btn btn-outline">
              Try Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailed;

