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
    'We could not complete your demo payment request. No amount was deducted.';

  return (
    <PaymentStatusCard
      headingId="payment-failed-heading"
      heading="Payment Failed"
      message={failureMessage}
      badgeText="DEMO DATA"
      icon={<XCircle className="h-7 w-7 text-[#DC2626]" aria-hidden="true" />}
      iconContainerClassName="border-[#FECACA] bg-[#FEF2F2]"
      actions={
        <>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] shadow-xs transition-colors hover:bg-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#60A5FA] focus:ring-offset-2"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Try Again
          </button>

          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#101828] transition-colors hover:bg-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#60A5FA]"
          >
            <LayoutDashboard className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
            Back
          </button>
        </>
      }
    />
  );
}
