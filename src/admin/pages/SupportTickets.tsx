import { useCallback, useEffect, useState } from 'react';
import { api } from '../../lib/api';

type TicketStatus = 'open' | 'in_progress' | 'resolved';

interface Ticket {
  id: number;
  reference: string;
  full_name: string;
  staff_id: string;
  enquiry_type: string;
  message: string;
  status: TicketStatus;
  created_at: string;
  updated_at: string;
}

const STATUS_LABEL: Record<TicketStatus, string> = { open: 'Open', in_progress: 'In progress', resolved: 'Resolved' };
const STATUS_TONE: Record<TicketStatus, string> = {
  open: 'bg-amber-50 text-amber-800 ring-amber-600/20',
  in_progress: 'bg-navy-50 text-navy-700 ring-navy-600/20',
  resolved: 'bg-brand-50 text-brand-700 ring-brand-600/20',
};
const FILTERS: { key: TicketStatus | 'all'; label: string }[] = [
  { key: 'open', label: 'Open' },
  { key: 'in_progress', label: 'In progress' },
  { key: 'resolved', label: 'Resolved' },
  { key: 'all', label: 'All' },
];

function formatWhen(sql: string) {
  const d = new Date(sql.replace(' ', 'T'));
  return Number.isNaN(d.getTime())
    ? sql
    : d.toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

/**
 * Tickets members raise from the Contact page. Staff read them here and
 * move each through Open, In progress and Resolved; replies happen by phone
 * or email using the member's details, quoting the reference.
 */
export default function SupportTickets() {
  const [filter, setFilter] = useState<TicketStatus | 'all'>('open');
  const [tickets, setTickets] = useState<Ticket[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<number | null>(null);

  const load = useCallback(() => {
    setError(null);
    api
      .get<Ticket[]>(filter === 'all' ? 'tickets.php' : `tickets.php?status=${filter}`)
      .then(setTickets)
      .catch((err: Error) => setError(err.message));
  }, [filter]);

  useEffect(() => {
    setTickets(null);
    load();
  }, [load]);

  async function changeStatus(ticket: Ticket, status: TicketStatus) {
    setSavingId(ticket.id);
    setError(null);
    try {
      await api.put(`tickets.php?id=${ticket.id}`, { status });
      // Drop it from a filtered view it no longer belongs to; update it in "All".
      setTickets((prev) =>
        prev
          ? filter === 'all'
            ? prev.map((t) => (t.id === ticket.id ? { ...t, status } : t))
            : prev.filter((t) => t.id !== ticket.id)
          : prev,
      );
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSavingId(null);
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-ink">Support Tickets</h1>
        <p className="mt-1 text-sm text-gray-500">
          Raised by members from the Contact page. Reply by phone or email, quoting the reference, then mark the ticket resolved.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter tickets by status">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            role="tab"
            aria-selected={filter === f.key}
            onClick={() => setFilter(f.key)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-150 ease-emil-out ${
              filter === f.key ? 'bg-ink text-white' : 'bg-white text-gray-600 ring-1 ring-inset ring-gray-200 hover:text-ink'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {error && <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {tickets === null && !error ? (
        <p className="text-sm text-gray-500">Loading…</p>
      ) : tickets && tickets.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-200 bg-white px-6 py-12 text-center">
          <p className="font-medium text-ink">No {filter === 'all' ? '' : `${STATUS_LABEL[filter as TicketStatus].toLowerCase()} `}tickets</p>
          <p className="mt-1 text-sm text-gray-500">New tickets from the Contact page appear under Open.</p>
        </div>
      ) : (
        <ul className="space-y-4">
          {tickets?.map((t) => (
            <li key={t.id} className="rounded-xl border border-gray-100 bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="select-all font-mono text-sm font-semibold text-ink">{t.reference}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${STATUS_TONE[t.status]}`}>
                      {STATUS_LABEL[t.status]}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-gray-500">
                    {t.enquiry_type} · {formatWhen(t.created_at)}
                  </div>
                </div>
                <label className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="sr-only">Status for {t.reference}</span>
                  <select
                    value={t.status}
                    disabled={savingId === t.id}
                    onChange={(e) => changeStatus(t, e.target.value as TicketStatus)}
                    className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-ink disabled:opacity-60"
                  >
                    {(Object.keys(STATUS_LABEL) as TicketStatus[]).map((s) => (
                      <option key={s} value={s}>
                        {STATUS_LABEL[s]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="mt-4 grid gap-1 text-sm sm:grid-cols-2">
                <div>
                  <span className="text-gray-500">Name: </span>
                  <span className="font-medium text-ink">{t.full_name}</span>
                </div>
                <div>
                  <span className="text-gray-500">Staff ID / SSNIT: </span>
                  <span className="select-all font-medium text-ink">{t.staff_id}</span>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-wrap rounded-lg bg-gray-50 px-4 py-3 text-sm leading-relaxed text-gray-700">{t.message}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
