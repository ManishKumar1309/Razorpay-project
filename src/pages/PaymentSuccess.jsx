import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, Info, LayoutDashboard, ReceiptText } from 'lucide-react';
import PaymentStatusCard from '../components/payment/PaymentStatusCard';
import {
  createDemoTransactionId,
  formatPaymentDateTime,
} from '../services/paymentService';
import { formatINR } from '../utils/validation';

const DEFAULT_DEMO_AMOUNT = 500;

/**
 * Payment Success Page displaying demo transaction details.
 */
export default function PaymentSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  const [fallbackDetails] = useState(() => ({
    transactionId: createDemoTransactionId(),
    dateTime: formatPaymentDateTime(new Date()),
  }));

  const state = location.state || {};
  const amount =
    state.amount !== undefined && state.amount !== null
      ? state.amount
      : DEFAULT_DEMO_AMOUNT;
  const transactionId = state.transactionId || fallbackDetails.transactionId;
  const dateTime = state.dateTime || fallbackDetails.dateTime;

  return (
    <PaymentStatusCard
      headingId="payment-success-heading"
      heading="Payment Successful"
      message="Your demo payment preview has been recorded. No actual transaction or money transfer took place."
      badgeText="DEMO DATA"
      icon={<CheckCircle2 className="h-7 w-7 text-[#2563EB]" aria-hidden="true" />}
      iconContainerClassName="border-[#60A5FA]/40 bg-[#EFF6FF]"
      actions={
        <>
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] shadow-xs transition-colors hover:bg-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#60A5FA] focus:ring-offset-2"
          >
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
            Back
          </button>

          <button
            type="button"
            onClick={() => navigate('/transactions')}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#101828] transition-colors hover:bg-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#60A5FA]"
          >
            <ReceiptText className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
            View Transactions
          </button>
        </>
      }
    >
      {/* Demo Transaction Details */}
      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
        <div className="border-b border-[#E2E8F0] pb-3 text-center">
          <p className="text-xs font-medium tracking-wide text-[#64748B] uppercase">
            Transaction Amount
          </p>
          <p className="mt-1 text-3xl font-bold tracking-tight tabular-nums text-[#101828]">
            {formatINR(amount)}
          </p>
        </div>

        <dl className="divide-y divide-[#E2E8F0] text-sm">
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[#64748B]">Demo Transaction ID</dt>
            <dd className="text-right font-mono text-xs font-semibold text-[#101828] sm:text-sm">
              {transactionId}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-[#64748B]">Payment Date & Time</dt>
            <dd className="text-right text-xs font-medium tabular-nums text-[#101828] sm:text-sm">
              {dateTime}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-4 pt-3">
            <dt className="text-[#64748B]">Payment Method</dt>
            <dd className="font-medium text-[#101828]">Razorpay (Demo)</dd>
          </div>
        </dl>
      </div>

      {/* Non-misleading demo clarification */}
      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2.5 text-xs text-[#64748B]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
        <p className="leading-relaxed">
          This screen uses sample demo data only. No real Razorpay payment was
          processed.
        </p>
      </div>
    </PaymentStatusCard>
  );
}
