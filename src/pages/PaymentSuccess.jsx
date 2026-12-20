import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, LayoutDashboard, ReceiptText } from 'lucide-react';
import PaymentStatusCard from '../components/payment/PaymentStatusCard';
import {
  createTransactionId,
  formatPaymentDateTime,
} from '../services/paymentService';
import { formatINR } from '../utils/validation';

const DEFAULT_AMOUNT = 500;

/**
 * Payment Success Page displaying transaction details.
 */
export default function PaymentSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  const [fallbackDetails] = useState(() => ({
    transactionId: createTransactionId(),
    dateTime: formatPaymentDateTime(new Date()),
  }));

  const state = location.state || {};
  const amount =
    state.amount !== undefined && state.amount !== null
      ? state.amount
      : DEFAULT_AMOUNT;
  const transactionId = state.transactionId || fallbackDetails.transactionId;
  const dateTime = state.dateTime || fallbackDetails.dateTime;

  return (
    <PaymentStatusCard
      headingId="payment-success-heading"
      heading="Payment Successful"
      message="Your payment details have been recorded."
      icon={<CheckCircle2 className="h-7 w-7 text-status-success" aria-hidden="true" />}
      iconContainerClassName="border-status-success-border bg-status-success-bg"
      actions={
        <>
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-primary px-4 py-2.5 text-sm font-semibold text-text-on-teal transition-colors hover:bg-teal-deep focus:outline-none focus:ring-2 focus:ring-teal-light focus:ring-offset-2"
          >
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
            Back
          </button>

          <button
            type="button"
            onClick={() => navigate('/transactions')}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-card px-4 py-2.5 text-sm font-semibold text-teal-deep transition-colors hover:bg-surface-bg focus:outline-none focus:ring-2 focus:ring-teal-light"
          >
            <ReceiptText className="h-4 w-4 text-text-secondary" aria-hidden="true" />
            View Transactions
          </button>
        </>
      }
    >
      {/* Transaction Details */}
      <div className="rounded-xl border border-border-subtle bg-surface-card p-4">
        <div className="border-b border-border-subtle pb-3 text-center">
          <p className="text-xs font-medium tracking-wide text-text-secondary uppercase">
            Transaction Amount
          </p>
          <p className="mt-1 text-3xl font-bold tracking-tight tabular-nums text-teal-deep">
            {formatINR(amount)}
          </p>
        </div>

        <dl className="divide-y divide-border-subtle text-sm">
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-text-secondary">Transaction ID</dt>
            <dd className="text-right font-mono text-xs font-semibold text-teal-deep sm:text-sm">
              {transactionId}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-text-secondary">Payment Date & Time</dt>
            <dd className="text-right text-xs font-medium tabular-nums text-teal-deep sm:text-sm">
              {dateTime}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-4 pt-3">
            <dt className="text-text-secondary">Payment Method</dt>
            <dd className="font-medium text-teal-deep">Razorpay</dd>
          </div>
        </dl>
      </div>
    </PaymentStatusCard>
  );
}
