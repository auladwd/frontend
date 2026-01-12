import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import Home from './pages/Home';
import AllScholarships from './pages/AllScholarships';
import ScholarshipDetails from './pages/ScholarshipDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import PaymentSuccess from './pages/PaymentSuccess';
import PaymentFailed from './pages/PaymentFailed';
import NotFound from './pages/NotFound';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import AdminDashboard from './pages/dashboard/AdminDashboard';
import ModeratorDashboard from './pages/dashboard/ModeratorDashboard';
import StudentDashboard from './pages/dashboard/StudentDashboard';
import PrivateRoute from './components/PrivateRoute';

// Support both VITE_STRIPE_PUBLISHABLE_KEY and VITE_STRIPE_PUBLIC_KEY for backward compatibility
const stripePublicKey =
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_STRIPE_PUBLIC_KEY;
const stripePromise =
  stripePublicKey && stripePublicKey.length > 0
    ? loadStripe(stripePublicKey)
    : null;

if (!stripePublicKey) {
  console.warn(
    'VITE_STRIPE_PUBLISHABLE_KEY or VITE_STRIPE_PUBLIC_KEY is not defined in frontend/.env — Stripe will not initialize.'
  );
}

function App() {
  return (
    <AuthProvider>
      <Elements stripe={stripePromise}>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="scholarships" element={<AllScholarships />} />
              <Route path="scholarships/:id" element={<ScholarshipDetails />} />
              <Route path="blog" element={<Blog />} />
              <Route path="contact" element={<Contact />} />
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
            </Route>

            {/* Private Routes */}
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <DashboardLayout />
                </PrivateRoute>
              }
            >
              <Route
                path="admin/*"
                element={
                  <PrivateRoute role="Admin">
                    <AdminDashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="moderator/*"
                element={
                  <PrivateRoute role="Moderator">
                    <ModeratorDashboard />
                  </PrivateRoute>
                }
              />
              <Route
                path="student/*"
                element={
                  <PrivateRoute>
                    <StudentDashboard />
                  </PrivateRoute>
                }
              />
            </Route>

            <Route
              path="/checkout/:applicationId"
              element={
                <PrivateRoute>
                  <Checkout />
                </PrivateRoute>
              }
            />
            <Route
              path="/payment/success"
              element={
                <PrivateRoute>
                  <PaymentSuccess />
                </PrivateRoute>
              }
            />
            <Route
              path="/payment/failed"
              element={
                <PrivateRoute>
                  <PaymentFailed />
                </PrivateRoute>
              }
            />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="colored"
          />
        </Router>
      </Elements>
    </AuthProvider>
  );
}

export default App;
