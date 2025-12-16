import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const location = useLocation();

  const adminLinks = [
    { path: '/dashboard/admin', label: 'Profile' },
    { path: '/dashboard/admin/add-scholarship', label: 'Add Scholarship' },
    {
      path: '/dashboard/admin/manage-scholarships',
      label: 'Manage Scholarships',
    },
    { path: '/dashboard/admin/manage-users', label: 'Manage Users' },
    { path: '/dashboard/admin/analytics', label: 'Analytics' },
  ];

  const moderatorLinks = [
    { path: '/dashboard/moderator', label: 'Profile' },
    { path: '/dashboard/moderator/applications', label: 'Manage Applications' },
    { path: '/dashboard/moderator/reviews', label: 'All Reviews' },
  ];

  const studentLinks = [
    { path: '/dashboard/student', label: 'Profile' },
    { path: '/dashboard/student/applications', label: 'My Applications' },
    { path: '/dashboard/student/reviews', label: 'My Reviews' },
  ];

  const links =
    user?.role === 'Admin'
      ? adminLinks
      : user?.role === 'Moderator'
      ? moderatorLinks
      : studentLinks;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed lg:static
          top-0 left-0
          w-64 min-h-screen bg-base-200 z-50
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Dashboard</h2>
            <button
              onClick={onClose}
              className="btn btn-square btn-ghost btn-sm lg:hidden"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <ul className="menu p-0">
            {links.map(link => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={location.pathname === link.path ? 'active' : ''}
                  onClick={() => {
                    // Close sidebar on mobile when link is clicked
                    if (window.innerWidth < 1024) {
                      onClose();
                    }
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
