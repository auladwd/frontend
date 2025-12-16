import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import api from '../utils/axios';

// Support both VITE_STRIPE_PUBLISHABLE_KEY and VITE_STRIPE_PUBLIC_KEY for backward compatibility
const stripePublicKey =
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_STRIPE_PUBLIC_KEY;
const stripePromise =
  stripePublicKey && stripePublicKey.length > 0
    ? loadStripe(stripePublicKey)
    : null;

if (!stripePublicKey) {
  console.error(
    'VITE_STRIPE_PUBLISHABLE_KEY or VITE_STRIPE_PUBLIC_KEY is not defined in frontend/.env — Stripe will not initialize.'
  );
}

const CheckoutForm = ({ application, clientSecret }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!stripe || !elements) {
      setLoading(false);
      setError('Stripe has not loaded yet. Please try again.');
      return;
    }

    const cardElement = elements.getElement(CardElement);

    const { error: stripeError, paymentIntent } =
      await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
        },
      });

    if (stripeError) {
      setError(stripeError.message);
      setLoading(false);
      // Do not call the server success endpoint on Stripe error. Just navigate to failed.
      navigate('/payment/failed');
      return;
    }

    if (paymentIntent && paymentIntent.status === 'succeeded') {
      // Notify backend with the paymentIntent id so server can verify with Stripe
      try {
        await api.post('/payment/success', {
          applicationId: application._id,
          paymentIntentId: paymentIntent.id,
        });
        navigate('/payment/success');
      } catch (err) {
        console.error(err);
        // If backend verification fails, go to failed page
        navigate('/payment/failed');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="card bg-base-100 shadow-xl p-6">
        <h3 className="text-xl font-bold mb-4">Payment Details</h3>
        <div className="border p-4 rounded-lg">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#424770',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
                invalid: {
                  color: '#9e2146',
                },
              },
            }}
          />
        </div>
        {error && (
          <div className="alert alert-error mt-4">
            <span>{error}</span>
          </div>
        )}
        <button
          type="submit"
          className="btn btn-primary btn-block mt-4"
          disabled={!stripe || loading}
        >
          {loading ? (
            <span className="loading loading-spinner"></span>
          ) : (
            `Pay $${application.applicationFees + application.serviceCharge}`
          )}
        </button>
      </div>
    </form>
  );
};

const Checkout = () => {
  const { applicationId } = useParams();
  const [application, setApplication] = useState(null);
  const [clientSecret, setClientSecret] = useState('');
  const [loadingHosted, setLoadingHosted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    fetchApplication();
  }, [applicationId]);

  // Detect Stripe redirect query params (session_id) and verify payment server-side
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const sessionId = params.get('session_id');
    if (sessionId) {
      // Verify the session with backend which will check payment status and update application
      (async () => {
        try {
          // Backend will verify the session with Stripe and mark application paid
          const res = await api.get(
            `/payment/verify?session_id=${encodeURIComponent(sessionId)}`
          );
          if (res.data && res.data.success) {
            // Navigate to the success page (this clears the query if your routes are set up)
            navigate('/payment/success');
          } else {
            console.error('Verification failed', res.data);
            navigate('/payment/failed');
          }
        } catch (err) {
          console.error('Error verifying Stripe session', err);
          navigate('/payment/failed');
        }
      })();
    }
  }, [location.search, navigate]);

  const fetchApplication = async () => {
    try {
      const res = await api.get(`/applications/${applicationId}`);
      setApplication(res.data);

      // Create payment intent
      const paymentRes = await api.post('/payment/create-payment-intent', {
        applicationId,
      });
      if (paymentRes?.data?.clientSecret) {
        setClientSecret(paymentRes.data.clientSecret);
      } else {
        console.error(
          'create-payment-intent did not return clientSecret',
          paymentRes?.data
        );
        setError('Failed to initialize payment. Please refresh the page.');
      }
    } catch (error) {
      console.error('Error fetching application:', error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        'Failed to load application. Please try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleHostedCheckout = async () => {
    setLoadingHosted(true);
    try {
      const res = await api.post('/payment/create-checkout-session', {
        applicationId,
      });
      if (res && res.data) {
        const { url, id } = res.data;
        if (url) {
          // Use assign to make behavior explicit
          window.location.assign(url);
          return;
        }
        console.error('create-checkout-session returned no url', res.data);
        setError('Failed to create checkout session. Please try again.');
      } else {
        console.error('Invalid response creating checkout session', res);
        setError('Invalid response from server. Please try again.');
      }
      setLoadingHosted(false);
    } catch (err) {
      console.error('Hosted checkout error', err);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        'Failed to create checkout session. Please check your connection and try again.';
      setError(errorMessage);
      setLoadingHosted(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!application && !loading) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-xl text-error mb-4">Application not found</p>
        {error && (
          <div className="alert alert-error max-w-md mx-auto">
            <span>{error}</span>
          </div>
        )}
        <button className="btn btn-primary mt-4" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  if (!stripePublicKey) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Stripe Not Configured</h1>
        <p className="mb-2">
          VITE_STRIPE_PUBLISHABLE_KEY is not set in your frontend environment.
        </p>
        <p>
          Please add the key to your `.env` file (see frontend/.env.example) and
          restart the dev server.
        </p>
        <div className="mt-4">
          <button
            className="btn btn-ghost"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">Application Summary</h2>
              <div className="space-y-2">
                <p>
                  <strong>Scholarship:</strong>{' '}
                  {application.scholarshipId?.scholarshipName || 'N/A'}
                </p>
                <p>
                  <strong>University:</strong> {application.universityName}
                </p>
                <p>
                  <strong>Degree:</strong> {application.degree}
                </p>
                <div className="divider"></div>
                <p>
                  <strong>Application Fee:</strong> $
                  {application.applicationFees}
                </p>
                <p>
                  <strong>Service Charge:</strong> ${application.serviceCharge}
                </p>
                <div className="divider"></div>
                <p className="text-2xl font-bold">
                  <strong>Total:</strong> $
                  {application.applicationFees + application.serviceCharge}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div>
          {error && !loading && (
            <div className="alert alert-error mb-4">
              <span>{error}</span>
            </div>
          )}
          {stripePromise && clientSecret && (
            <>
              <div className="mb-6">
                <div className="card bg-base-100 shadow-sm p-4">
                  <h3 className="text-lg font-semibold mb-2">
                    কীভাবে পেমেন্ট করবেন
                  </h3>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>
                      অ্যাপ্লিকেশন বিবরণ খতিয়ে দেখুন এবং মোট পরিমাণ নিশ্চিত
                      করুন।
                    </li>
                    <li>
                      কার্ড ডিটেইল দিন এবং <strong>Pay</strong> চাপুন।
                    </li>
                    <li>
                      টেস্টিং-এর জন্য ব্যবহার করুন:{' '}
                      <code>4242 4242 4242 4242</code> (valid expiry/CVC
                      যেকোনো)।
                    </li>
                    <li>
                      পেমেন্ট সফল হলে আপনি <em>Payment Success</em> পেজে চলে
                      যাবেন এবং আবেদন "paid" হবে।
                    </li>
                    <li>
                      যদি ব্যর্থ হয়, আপনি <em>Payment Failed</em> পেজে পড়বেন —
                      তারপর পুনরায় চেষ্টা করুন বা সাপোর্টে যোগাযোগ করুন।
                    </li>
                  </ul>
                </div>
              </div>
              <div className="mb-4">
                <button
                  className="btn btn-secondary"
                  onClick={handleHostedCheckout}
                  disabled={loadingHosted}
                >
                  {loadingHosted ? (
                    <span className="loading loading-spinner"></span>
                  ) : (
                    'Pay with Hosted Checkout'
                  )}
                </button>
              </div>
              <Elements stripe={stripePromise} options={{ clientSecret }}>
                <CheckoutForm
                  application={application}
                  clientSecret={clientSecret}
                />
              </Elements>
            </>
          )}
          {!stripePromise && !loading && (
            <div className="alert alert-warning">
              <span>
                Stripe is not properly configured. Please contact support.
              </span>
            </div>
          )}
          {!clientSecret && !loading && stripePromise && (
            <div className="alert alert-warning">
              <span>
                Unable to initialize payment. Please refresh the page or contact
                support.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Checkout;
