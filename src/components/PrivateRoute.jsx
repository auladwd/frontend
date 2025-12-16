import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children, role }) => {
  const { user, loading } = useAuth();

  // While loading (auth state is being checked)
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  // If no user (not logged in)
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If role is specified and user doesn't have required role
  if (role && user.role !== role && user.role !== 'Admin') {
    return <Navigate to="/" replace />;
  }

  return children; // If user has the required role or no role is specified, render the children
};

export default PrivateRoute;
