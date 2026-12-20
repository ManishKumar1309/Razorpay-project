import {
  AlertCircle,
  ArrowRight,
  CreditCard,
  IndianRupee,
  Loader2,
  Lock,
  Mail,
  RotateCcw,
  User,
} from 'lucide-react';

/**
 * Single centered Payment Form card containing all customer fields,
 * Razorpay payment method indicator, and action controls.
 */
export default function PaymentForm({
  values,
  errors,
  touched,
  isFormValid,
  isProcessing,
  onChange,
  onBlur,
  onSubmit,
  onReset,
}) {
  const getInputBorderClass = (fieldName) => {
    const hasError = touched[fieldName] && errors[fieldName];
    if (hasError) {
      return 'border-status-error bg-status-error-bg/40 focus-within:border-status-error focus-within:ring-2 focus-within:ring-status-error/15';
    }
    return 'border-border-subtle bg-surface-bg hover:border-teal-light focus-within:border-teal-primary focus-within:ring-2 focus-within:ring-teal-primary/20';
  };

  return (
    <section
      aria-labelledby="payment-form-heading"
      className="overflow-hidden rounded-2xl border border-border-subtle bg-surface-card"
    >
      {/* Card Header */}
      <div className="flex items-start justify-between gap-3 border-b border-border-subtle px-6 py-5 sm:px-7">
        <div>
          <h1
            id="payment-form-heading"
            className="text-xl font-bold tracking-tight text-teal-deep"
          >
            Payment Details
          </h1>
          <p className="mt-0.5 text-sm text-text-secondary">
            Complete the form below to proceed
          </p>
        </div>
      </div>

      {/* Form Body */}
      <form onSubmit={onSubmit} noValidate className="space-y-4 px-6 py-6 sm:px-7">
        {/* 1. Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="mb-1.5 block text-sm font-medium text-teal-deep"
          >
            Full Name <span className="text-status-error">*</span>
          </label>
          <div
            className={`flex items-center rounded-xl border transition-colors ${getInputBorderClass(
              'fullName'
            )}`}
          >
            <span className="pl-3.5 text-text-secondary">
              <User className="h-4 w-4" aria-hidden="true" />
            </span>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Enter Name"
              value={values.fullName}
              disabled={isProcessing}
              aria-invalid={Boolean(touched.fullName && errors.fullName)}
              aria-describedby={
                touched.fullName && errors.fullName ? 'fullName-error' : undefined
              }
              onChange={(e) => onChange('fullName', e.target.value)}
              onBlur={() => onBlur('fullName')}
              className="w-full bg-transparent px-3 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
          {touched.fullName && errors.fullName && (
            <p
              id="fullName-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-status-error"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.fullName}
            </p>
          )}
        </div>

        {/* 2. Email Address */}
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-teal-deep"
          >
            Email Address <span className="text-status-error">*</span>
          </label>
          <div
            className={`flex items-center rounded-xl border transition-colors ${getInputBorderClass(
              'email'
            )}`}
          >
            <span className="pl-3.5 text-text-secondary">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </span>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter Email Address"
              value={values.email}
              disabled={isProcessing}
              aria-invalid={Boolean(touched.email && errors.email)}
              aria-describedby={
                touched.email && errors.email ? 'email-error' : undefined
              }
              onChange={(e) => onChange('email', e.target.value)}
              onBlur={() => onBlur('email')}
              className="w-full bg-transparent px-3 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
          {touched.email && errors.email && (
            <p
              id="email-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-status-error"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>

        {/* 3. Phone Number (+91 prefix) */}
        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-sm font-medium text-teal-deep"
          >
            Phone Number <span className="text-status-error">*</span>
          </label>
          <div
            className={`flex items-center overflow-hidden rounded-xl border transition-colors ${getInputBorderClass(
              'phone'
            )}`}
          >
            <span className="flex shrink-0 items-center border-r border-border-subtle bg-surface-alt px-3.5 py-2.5 text-sm font-semibold text-teal-deep select-none">
              +91
            </span>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              value={values.phone}
              disabled={isProcessing}
              aria-invalid={Boolean(touched.phone && errors.phone)}
              aria-describedby={
                touched.phone && errors.phone ? 'phone-error' : 'phone-hint'
              }
              onChange={(e) => {
                const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
                onChange('phone', digitsOnly);
              }}
              onBlur={() => onBlur('phone')}
              className="w-full bg-transparent px-3 py-2.5 text-sm tabular-nums text-text-primary placeholder:text-text-secondary/60 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
          {touched.phone && errors.phone ? (
            <p
              id="phone-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-status-error"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.phone}
            </p>
          ) : (
            <p id="phone-hint" className="mt-1.5 text-xs text-text-secondary"></p>
          )}
        </div>

        {/* 4. Payment Amount (INR ₹) */}
        <div>
          <label
            htmlFor="amount"
            className="mb-1.5 block text-sm font-medium text-teal-deep"
          >
            Payment Amount <span className="text-status-error">*</span>
          </label>
          <div
            className={`flex items-center overflow-hidden rounded-xl border transition-colors ${getInputBorderClass(
              'amount'
            )}`}
          >
            <span className="flex shrink-0 items-center border-r border-border-subtle bg-surface-alt px-3.5 py-2.5 text-teal-deep select-none">
              <IndianRupee className="h-4 w-4" aria-hidden="true" />
            </span>
            <input
              id="amount"
              name="amount"
              type="text"
              inputMode="decimal"
              placeholder="500.00"
              value={values.amount}
              disabled={isProcessing}
              aria-invalid={Boolean(touched.amount && errors.amount)}
              aria-describedby={
                touched.amount && errors.amount ? 'amount-error' : 'amount-hint'
              }
              onChange={(e) => onChange('amount', e.target.value.trimStart())}
              onBlur={() => onBlur('amount')}
              className="w-full bg-transparent px-3 py-2.5 text-sm tabular-nums text-text-primary placeholder:text-text-secondary/60 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
            />
            <span className="pr-3.5 text-xs font-semibold tracking-wide text-text-secondary select-none">
              INR
            </span>
          </div>
          {touched.amount && errors.amount ? (
            <p
              id="amount-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-status-error"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.amount}
            </p>
          ) : (
            <p id="amount-hint" className="mt-1.5 text-xs text-text-secondary">
              Minimum ₹1
            </p>
          )}
        </div>

        {/* Small Payment Method Section */}
        <div className="flex items-center justify-between rounded-xl border border-border-subtle bg-surface-alt px-3.5 py-2.5">
          <span className="text-xs font-medium text-text-secondary">
            Payment Method
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-deep">
            <CreditCard className="h-3.5 w-3.5 text-teal-primary" aria-hidden="true" />
            Razorpay
          </span>
        </div>

        {/* Temporary Processing Message */}
        {isProcessing && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-2.5 rounded-xl border border-teal-light bg-surface-alt px-3.5 py-3 text-xs"
          >
            <Loader2
              className="h-4 w-4 shrink-0 animate-spin text-teal-primary"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-teal-deep">
                Processing payment...
              </p>
              <p className="text-text-secondary">
                Please wait while we process your request.
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onReset}
            disabled={isProcessing}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-alt px-4 py-2.5 text-sm font-semibold text-teal-deep transition-colors hover:bg-surface-bg focus:outline-none focus:ring-2 focus:ring-teal-light disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCcw className="h-4 w-4 text-text-secondary" aria-hidden="true" />
            Reset
          </button>

          <button
            type="submit"
            disabled={isProcessing || !isFormValid}
            className="inline-flex flex-[1.6] items-center justify-center gap-2 rounded-xl bg-teal-primary px-5 py-2.5 text-sm font-semibold text-text-on-teal transition-colors hover:bg-teal-deep focus:outline-none focus:ring-2 focus:ring-teal-light focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-teal-primary/50"
          >
            {isProcessing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Processing...
              </>
            ) : (
              <>
                Pay Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Subtle Footer */}
      <div className="flex items-center justify-center gap-1.5 border-t border-border-subtle bg-surface-alt px-6 py-3 text-xs text-text-secondary">
        <Lock className="h-3.5 w-3.5 text-teal-deep" aria-hidden="true" />
        <span>
          Powered by <span className="font-semibold text-teal-deep">Razorpay</span>
        </span>
      </div>
    </section>
  );
}
