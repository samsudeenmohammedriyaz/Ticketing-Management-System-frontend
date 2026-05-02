export default function TicketCard({ ticket, isAdmin, onResolve }) {
  const isResolved = ticket.status === 'RESOLVED';

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });

  return (
    <div className={`bg-white rounded-xl border p-5 shadow-sm transition hover:shadow-md ${
      isResolved ? 'border-green-200' : 'border-gray-200'
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="text-base font-semibold text-gray-800 leading-tight">{ticket.title}</h3>
        <span className={`shrink-0 text-xs font-medium px-2.5 py-1 rounded-full ${
          isResolved
            ? 'bg-green-100 text-green-700'
            : 'bg-yellow-100 text-yellow-700'
        }`}>
          {isResolved ? 'Resolved' : 'Open'}
        </span>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 mb-3 leading-relaxed">{ticket.description}</p>

      {/* Meta info */}
      <div className="text-xs text-gray-400 space-y-0.5">
        <p>Created by <span className="font-medium text-gray-500">{ticket.createdByName}</span></p>
        <p>{formatDate(ticket.createdAt)}</p>
        {isResolved && (
          <p className="text-green-600">
            Resolved by <span className="font-medium">{ticket.resolvedByName}</span>
            {ticket.resolvedAt && ` · ${formatDate(ticket.resolvedAt)}`}
          </p>
        )}
      </div>

      {/* Resolve button — only for ADMIN on OPEN tickets */}
      {isAdmin && !isResolved && (
        <button
          onClick={() => onResolve(ticket.id)}
          className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-2 rounded-lg transition"
        >
          Mark as Resolved
        </button>
      )}
    </div>
  );
}
