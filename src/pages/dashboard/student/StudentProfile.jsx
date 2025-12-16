import { Link } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';

const StudentProfile = () => {
  const { user } = useAuth();

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">Student Profile</h1>
        <Link to="/" className="btn btn-primary btn-sm sm:btn-md">
          Home
        </Link>
      </div>
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
            <div className="avatar">
              <div className="w-20 sm:w-24 rounded-full">
                <img src={user?.photoURL || 'https://ui-avatars.com/api/?name=' + user?.name} alt={user?.name} />
              </div>
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-xl sm:text-2xl font-bold">{user?.name}</h2>
              <p className="text-gray-600 text-sm sm:text-base">{user?.email}</p>
              <p className="badge badge-accent mt-2">{user?.role}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;

