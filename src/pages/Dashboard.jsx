import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import TicketCard from '../components/TicketCard';

export default function Dashboard() {
  const { user } = useAuth();
  const isAdmin  = user?.role === 'ADMIN';

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter]   = useState('ALL'); // ALL | OPEN | RESOLVED

  const fetchTickets = async () => {
    try {
      const { data } = await api.get('/tickets');
      setTickets(data);
    } catch (err) {
      console.error('Failed to load tickets', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTickets(); }, []);

  const handleResolve = async (ticketId) => {
    try {
      const { data } = await api.patch(`/tickets/${ticketId}/resolve`);
      setTickets((prev) => prev.map((t) => (t.id === ticketId ? data : t)));
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to resolve ticket');
    }
  };

  const filtered = tickets.filter((t) =>
    filter === 'ALL' ? true : t.status === filter
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-semibold text-gray-800">
              {isAdmin ? 'All Tickets' : 'My Tickets'}
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              {filtered.length} ticket{filtered.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Filter buttons */}
          <div className="flex gap-2">
            {['ALL', 'OPEN', 'RESOLVED'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-sm px-3 py-1.5 rounded-lg font-medium transition ${
                  filter === f
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                {f.charAt(0) + f.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <p className="text-center text-gray-400 py-12">Loading tickets...</p>
        ) : filtered.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            <p className="text-4xl mb-3">🎫</p>
            <p>No tickets found.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {filtered.map((ticket) => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
                isAdmin={isAdmin}
                onResolve={handleResolve}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
