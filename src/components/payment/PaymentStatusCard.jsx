import { Lock } from 'lucide-react';

/**
 * Reusable single-card layout for payment status pages (Success / Failed).
 * Matches the navy, electric blue, and white fintech theme of PaymentForm.
 */
export default function PaymentStatusCard({
  icon,
  iconContainerClassName,
  badgeText,
  headingId,
  heading,
  message,
  children,
  actions,
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4 py-8 text-[#101828] sm:px-6 sm:py-12">
      <div className="w-full max-w-[480px]">
        <section
          aria-labelledby={headingId}
          className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-sm"
        >
          <div className="px-6 py-7 sm:px-7">
            {/* Top Status Icon & Optional Badge */}
            <div className="flex flex-col items-center text-center">
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${iconContainerClassName}`}
              >
                {icon}
              </div>

              {badgeText && (
                <span className="mt-4 inline-flex items-center rounded-full border border-[#60A5FA]/40 bg-[#F8FAFC] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#2563EB]">
                  {badgeText}
                </span>
              )}

              <h1
                id={headingId}
                className="mt-3 text-2xl font-bold tracking-tight text-[#101828]"
              >
                {heading}
              </h1>

              {message && (
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#64748B]">
                  {message}
                </p>
              )}
            </div>

            {/* Optional Details Section */}
            {children && <div className="mt-6">{children}</div>}

            {/* Action Buttons */}
            {actions && (
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                {actions}
              </div>
            )}
          </div>

          {/* Subtle Footer */}
          <div className="flex items-center justify-center gap-1.5 border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-3 text-xs text-[#64748B]">
            <Lock className="h-3.5 w-3.5 text-[#101828]" aria-hidden="true" />
            <span>
              Powered by <span className="font-semibold text-[#101828]">Razorpay</span>
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}
