import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <Link to="/dashboard" className="text-lg font-semibold text-blue-600 tracking-tight">
        TicketHub
      </Link>

      <div className="flex items-center gap-4">
        {user?.role === 'USER' && (
          <Link
            to="/create-ticket"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-1.5 rounded-lg transition"
          >
            + New Ticket
          </Link>
        )}

        <div className="text-sm text-gray-600">
          <span className="font-medium">{user?.name}</span>
          <span className={`ml-2 text-xs px-2 py-0.5 rounded-full font-medium ${
            user?.role === 'ADMIN'
              ? 'bg-purple-100 text-purple-700'
              : 'bg-blue-100 text-blue-700'
          }`}>
            {user?.role}
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="text-sm text-gray-500 hover:text-red-600 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
