import { useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, RotateCcw, XCircle } from 'lucide-react';
import PaymentStatusCard from '../components/payment/PaymentStatusCard';

/**
 * Payment Failed Page displaying a failure message and recovery actions.
 */
export default function PaymentFailed() {
  const location = useLocation();
  const navigate = useNavigate();

  const failureMessage =
    location.state?.errorMessage ||
    'We could not complete your payment request. Please try again.';

  return (
    <PaymentStatusCard
      headingId="payment-failed-heading"
      heading="Payment Failed"
      message={failureMessage}
      icon={<XCircle className="h-7 w-7 text-status-error" aria-hidden="true" />}
      iconContainerClassName="border-status-error-border bg-status-error-bg"
      actions={
        <>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-primary px-4 py-2.5 text-sm font-semibold text-text-on-teal transition-colors hover:bg-teal-deep focus:outline-none focus:ring-2 focus:ring-teal-light focus:ring-offset-2"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Try Again
          </button>

          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-card px-4 py-2.5 text-sm font-semibold text-teal-deep transition-colors hover:bg-surface-bg focus:outline-none focus:ring-2 focus:ring-teal-light"
          >
            <LayoutDashboard className="h-4 w-4 text-text-secondary" aria-hidden="true" />
            Back
          </button>
        </>
      }
    />
  );
}
