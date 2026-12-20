import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Plus,
  ReceiptText,
  Search,
  X,
  XCircle,
} from 'lucide-react';
import { getTransactions } from '../services/transactionService';
import { formatINR } from '../utils/validation';

const STATUS_FILTERS = ['All', 'Success', 'Failed'];

function StatusBadge({ status }) {
  if (status === 'Failed') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-status-error-border bg-status-error-bg px-2.5 py-0.5 text-xs font-semibold text-status-error">
        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
        Failed
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-status-success-border bg-status-success-bg px-2.5 py-0.5 text-xs font-semibold text-status-success">
      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
      Success
    </span>
  );
}

/**
 * Transactions History page displaying persisted payment records
 * with search by Transaction ID or Customer Name and status filtering.
 */
export default function Transactions() {
  const navigate = useNavigate();
  const [transactions] = useState(() => getTransactions());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredTransactions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return transactions.filter((txn) => {
      const matchesStatus =
        statusFilter === 'All' || txn.status === statusFilter;

      if (!matchesStatus) return false;
      if (!query) return true;

      return (
        txn.transactionId.toLowerCase().includes(query) ||
        txn.customerName.toLowerCase().includes(query)
      );
    });
  }, [transactions, searchQuery, statusFilter]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
  };

  return (
    <div className="min-h-screen bg-surface-bg text-text-primary">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Header */}
        <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-deep text-text-on-teal">
              <ReceiptText className="h-5 w-5 text-teal-light" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-teal-deep sm:text-3xl">
                Transactions
              </h1>
              <p className="mt-0.5 text-sm text-text-secondary">
                Review payment activity and status history
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-teal-primary px-4 py-2.5 text-sm font-semibold text-text-on-teal transition-colors hover:bg-teal-deep focus:outline-none focus:ring-2 focus:ring-teal-light focus:ring-offset-2"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            New Payment
          </button>
        </header>

        {/* Main Card */}
        <section
          aria-label="Transactions list"
          className="overflow-hidden rounded-2xl border border-border-subtle bg-surface-alt"
        >
          {/* Search & Filter Controls */}
          <div className="flex flex-col gap-3 border-b border-border-subtle p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            {/* Search Input */}
            <div className="relative w-full sm:max-w-sm">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-secondary"
                aria-hidden="true"
              />
              <input
                type="text"
                aria-label="Search by Transaction ID or Customer Name"
                placeholder="Search by Transaction ID or Customer Name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-border-subtle bg-surface-card py-2 pr-9 pl-10 text-sm text-text-primary placeholder:text-text-secondary/70 transition-colors hover:border-teal-light focus:border-teal-primary focus:ring-2 focus:ring-teal-primary/20 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-text-secondary transition-colors hover:bg-surface-bg hover:text-teal-deep"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Status Filter Buttons */}
            <div
              role="group"
              aria-label="Filter by payment status"
              className="inline-flex w-full rounded-xl border border-border-subtle bg-surface-card p-1 sm:w-auto"
            >
              {STATUS_FILTERS.map((filter) => {
                const isActive = statusFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setStatusFilter(filter)}
                    className={`flex-1 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:flex-initial ${
                      isActive
                        ? 'bg-teal-primary text-text-on-teal'
                        : 'text-text-secondary hover:text-teal-deep'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Empty States or Responsive Table */}
          {transactions.length === 0 ? (
            <div className="flex flex-col items-center justify-center bg-surface-card px-6 py-14 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border-subtle bg-surface-alt text-teal-primary">
                <ReceiptText className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-base font-semibold text-teal-deep">
                No transactions yet
              </h2>
              <p className="mt-1 max-w-sm text-sm text-text-secondary">
                Completed or failed payments will appear here once you submit
                the payment form.
              </p>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface-alt px-4 py-2 text-sm font-semibold text-teal-deep transition-colors hover:bg-surface-bg focus:outline-none focus:ring-2 focus:ring-teal-light"
              >
                <ArrowLeft className="h-4 w-4 text-text-secondary" aria-hidden="true" />
                Go to Payment Form
              </button>
            </div>
          ) : filteredTransactions.length === 0 ? (
            <div className="flex flex-col items-center justify-center bg-surface-card px-6 py-14 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border-subtle bg-surface-alt text-text-secondary">
                <Search className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-base font-semibold text-teal-deep">
                No matching transactions
              </h2>
              <p className="mt-1 max-w-sm text-sm text-text-secondary">
                Try adjusting your search term or status filter to see more
                records.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface-alt px-4 py-2 text-sm font-semibold text-teal-deep transition-colors hover:bg-surface-bg focus:outline-none focus:ring-2 focus:ring-teal-light"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              {/* Desktop / Tablet Table */}
              <div className="hidden overflow-x-auto bg-surface-card md:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border-subtle bg-surface-alt text-xs font-semibold tracking-wide text-teal-deep uppercase">
                      <th scope="col" className="px-5 py-3.5">
                        Transaction ID
                      </th>
                      <th scope="col" className="px-5 py-3.5">
                        Customer Name
                      </th>
                      <th scope="col" className="px-5 py-3.5">
                        Email
                      </th>
                      <th scope="col" className="px-5 py-3.5">
                        Amount
                      </th>
                      <th scope="col" className="px-5 py-3.5">
                        Payment Status
                      </th>
                      <th scope="col" className="px-5 py-3.5">
                        Date & Time
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle">
                    {filteredTransactions.map((txn) => (
                      <tr
                        key={txn.transactionId}
                        className="transition-colors hover:bg-surface-bg/80"
                      >
                        <td className="px-5 py-4 font-mono text-xs font-semibold whitespace-nowrap text-teal-deep">
                          {txn.transactionId}
                        </td>
                        <td className="px-5 py-4 font-medium text-teal-deep">
                          {txn.customerName || '—'}
                        </td>
                        <td className="px-5 py-4 text-text-secondary">
                          {txn.email || '—'}
                        </td>
                        <td className="px-5 py-4 font-semibold tabular-nums whitespace-nowrap text-teal-deep">
                          {formatINR(txn.amount)}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap">
                          <StatusBadge status={txn.status} />
                        </td>
                        <td className="px-5 py-4 text-xs tabular-nums whitespace-nowrap text-text-secondary">
                          {txn.dateTime || '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Responsive Card View */}
              <div className="divide-y divide-border-subtle bg-surface-card md:hidden">
                {filteredTransactions.map((txn) => (
                  <article key={txn.transactionId} className="space-y-2.5 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-teal-deep">
                          {txn.customerName || '—'}
                        </p>
                        <p className="text-xs text-text-secondary">
                          {txn.email || '—'}
                        </p>
                      </div>
                      <StatusBadge status={txn.status} />
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-alt px-3 py-2 text-xs">
                      <span className="font-mono font-semibold text-teal-deep">
                        {txn.transactionId}
                      </span>
                      <span className="text-sm font-bold tabular-nums text-teal-deep">
                        {formatINR(txn.amount)}
                      </span>
                    </div>

                    <p className="text-xs tabular-nums text-text-secondary">
                      {txn.dateTime || '—'}
                    </p>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
