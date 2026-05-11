import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white border-b border-blue-900">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold">
            School Fee Manager
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {user ? (
              <>
                <Link to="/dashboard" className="hover:text-blue-200 text-sm font-medium">
                  Dashboard
                </Link>
                <Link to="/students" className="hover:text-blue-200 text-sm font-medium">
                  Students
                </Link>
                <Link to="/payments" className="hover:text-blue-200 text-sm font-medium">
                  Payments
                </Link>
                <Link to="/reports" className="hover:text-blue-200 text-sm font-medium">
                  Reports
                </Link>
                <div className="flex items-center gap-4 ml-4 pl-4 border-l border-blue-400">
                  <span className="text-xs">{user.name || user.email}</span>
                  <button
                    onClick={handleLogout}
                    className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-xs font-medium"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-blue-200 text-sm font-medium">
                  Login
                </Link>
                <Link to="/register" className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded text-xs font-medium">
                  Register
                </Link>
              </>
            )}
          </div>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2">
            {user ? (
              <>
                <Link to="/dashboard" className="block py-2 hover:text-blue-200">
                  Dashboard
                </Link>
                <Link to="/students" className="block py-2 hover:text-blue-200">
                  Students
                </Link>
                <Link to="/payments" className="block py-2 hover:text-blue-200">
                  Payments
                </Link>
                <Link to="/reports" className="block py-2 hover:text-blue-200">
                  Reports
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left py-2 hover:text-blue-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block py-2 hover:text-blue-200">
                  Login
                </Link>
                <Link to="/register" className="block py-2 hover:text-blue-200">
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
