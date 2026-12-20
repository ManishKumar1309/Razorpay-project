import { Lock } from 'lucide-react';

/**
 * Reusable single-card layout for payment status pages (Success / Failed).
 * Uses the Soft Teal theme design tokens.
 */
export default function PaymentStatusCard({
  icon,
  iconContainerClassName,
  headingId,
  heading,
  message,
  children,
  actions,
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-surface-bg px-4 py-8 text-text-primary sm:px-6 sm:py-12">
      <div className="w-full max-w-[480px]">
        <section
          aria-labelledby={headingId}
          className="overflow-hidden rounded-2xl border border-border-subtle bg-surface-alt"
        >
          <div className="px-6 py-7 sm:px-7">
            {/* Top Status Icon & Heading */}
            <div className="flex flex-col items-center text-center">
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${iconContainerClassName}`}
              >
                {icon}
              </div>

              <h1
                id={headingId}
                className="mt-4 text-2xl font-bold tracking-tight text-teal-deep"
              >
                {heading}
              </h1>

              {message && (
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-secondary">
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
          <div className="flex items-center justify-center gap-1.5 border-t border-border-subtle bg-surface-card px-6 py-3 text-xs text-text-secondary">
            <Lock className="h-3.5 w-3.5 text-teal-deep" aria-hidden="true" />
            <span>
              Powered by <span className="font-semibold text-teal-deep">Razorpay</span>
            </span>
          </div>
        </section>
      </div>
    </main>
  );
}
