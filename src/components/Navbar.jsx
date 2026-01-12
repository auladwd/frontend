import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    [
      'px-3 py-2 rounded-lg text-[15px] font-medium transition-all duration-300',
      isActive
        ? 'bg-primary text-primary-content shadow'
        : 'text-base-content/80 hover:text-primary hover:bg-base-200',
    ].join(' ');

  const avatarSrc =
    user?.photoURL ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user?.name || 'User'
    )}`;

  return (
    <div className="sticky top-0 z-50">
      <div className="navbar bg-base-100/80 backdrop-blur border-b border-base-200 px-4 lg:px-10 py-2">
        {/* Brand */}
        <div className="navbar-start">
          <Link
            to="/"
            className="group flex items-center gap-2 select-none"
            aria-label="ScholarStream Home"
          >
            <div className="w-10 h-10 rounded-2xl bg-primary/15 flex items-center justify-center shadow-sm group-hover:bg-primary/25 transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-10 h-10 text-primary"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.499 5.258 50.558 50.558 0 00-2.658.813m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"
                />
              </svg>
            </div>
            <div className="leading-tight">
              <p className="text-xl font-extrabold tracking-tight text-base-content">
                Scholar<span className="text-primary">Stream</span>
              </p>
              <p className="text-[12px] text-base-content/60 -mt-1">
                Scholarships made simple
              </p>
            </div>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-2">
            <li>
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/scholarships" className={navLinkClass}>
                All Scholarships
              </NavLink>
            </li>
            <li>
              <NavLink to="/blog" className={navLinkClass}>
                Blog
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Right Side */}
        <div className="navbar-end gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="btn btn-ghost btn-circle hover:bg-base-200"
          >
            {theme === 'dark' ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden
              >
                <path d="M10 2a.75.75 0 01.75.75V4a.75.75 0 01-1.5 0V2.75A.75.75 0 0110 2zM15.657 4.343a.75.75 0 011.06 1.06l-1.06 1.06a.75.75 0 11-1.06-1.06l1.06-1.06zM18 10a.75.75 0 01-.75.75H16a.75.75 0 010-1.5h1.25A.75.75 0 0118 10zM15.657 15.657a.75.75 0 00-1.06 1.06l1.06 1.06a.75.75 0 101.06-1.06l-1.06-1.06zM10 16a.75.75 0 01-.75.75V18a.75.75 0 011.5 0v-1.25A.75.75 0 0110 16zM4.343 15.657a.75.75 0 00-1.06-1.06L2.225 15.657a.75.75 0 101.06 1.06l1.058-1.06zM2 10a.75.75 0 01.75-.75H4a.75.75 0 010 1.5H2.75A.75.75 0 012 10zM4.343 4.343a.75.75 0 011.06-1.06L6.463 4.343a.75.75 0 11-1.06 1.06L4.343 4.343zM10 5.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden
              >
                <path d="M17.293 13.293A8 8 0 116.707 2.707a7 7 0 0010.586 10.586z" />
              </svg>
            )}
          </button>
          {/* Desktop Auth Buttons / User */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <div className="dropdown dropdown-end">
                <label
                  tabIndex={0}
                  className="btn btn-ghost rounded-full px-2 hover:bg-base-200"
                >
                  <div className="flex items-center gap-2">
                    <div className="avatar">
                      <div className="w-10 rounded-full ring-2 ring-primary/30">
                        <img src={avatarSrc} alt={user?.name || 'User'} />
                      </div>
                    </div>
                    <div className="hidden xl:block text-left">
                      <p className="text-sm font-semibold leading-4">
                        {user?.name || 'User'}
                      </p>
                      <p className="text-xs text-base-content/60 capitalize">
                        {user?.role || 'member'}
                      </p>
                    </div>
                  </div>
                </label>

                <ul
                  tabIndex={0}
                  className="dropdown-content mt-3 w-56 rounded-2xl bg-base-100 shadow-xl border border-base-200 p-2"
                >
                  <li>
                    <NavLink
                      to={`/dashboard/${user?.role?.toLowerCase()}`}
                      className="rounded-xl hover:bg-base-200"
                    >
                      Dashboard
                    </NavLink>
                  </li>
                  <div className="my-1 h-px bg-base-200" />
                  <li>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="rounded-xl text-error hover:bg-error/10 text-left"
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="btn btn-ghost rounded-xl text-[15px]"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn btn-primary rounded-xl text-[15px] shadow-md hover:shadow-lg transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="lg:hidden dropdown dropdown-end">
            <label
              tabIndex={0}
              className="btn btn-ghost btn-circle hover:bg-base-200"
              aria-label="Open menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </label>

            <ul
              tabIndex={0}
              className="dropdown-content mt-3 w-72 rounded-2xl bg-base-100 shadow-xl border border-base-200 p-3"
            >
              {/* Mobile user header */}
              {user && (
                <div className="flex items-center gap-3 p-2 rounded-2xl bg-base-200/60 mb-2">
                  <div className="avatar">
                    <div className="w-11 rounded-full ring-2 ring-primary/30">
                      <img src={avatarSrc} alt={user?.name || 'User'} />
                    </div>
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold truncate">
                      {user?.name || 'User'}
                    </p>
                    <p className="text-xs text-base-content/60 capitalize">
                      {user?.role || 'member'}
                    </p>
                  </div>
                </div>
              )}

              <li>
                <NavLink to="/" className={navLinkClass}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/scholarships" className={navLinkClass}>
                  All Scholarships
                </NavLink>
              </li>
              <li>
                <NavLink to="/blog" className={navLinkClass}>
                  Blog
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className={navLinkClass}>
                  Contact
                </NavLink>
              </li>

              {user ? (
                <>
                  <li className="mt-1">
                    <NavLink
                      to={`/dashboard/${user?.role?.toLowerCase()}`}
                      className={navLinkClass}
                    >
                      Dashboard
                    </NavLink>
                  </li>
                  <li className="mt-1">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 rounded-lg text-[15px] font-medium text-error hover:bg-error/10 transition"
                    >
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <Link to="/login" className="btn btn-ghost rounded-xl">
                    Login
                  </Link>
                  <Link to="/register" className="btn btn-primary rounded-xl">
                    Register
                  </Link>
                </div>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
