import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  FlaskConical,
  IndianRupee,
  Loader2,
  Lock,
  Mail,
  RotateCcw,
  User,
} from 'lucide-react';
import { formatINR } from '../../utils/validation';

/**
 * Single centered Payment Form card containing all customer fields,
 * Razorpay payment method indicator, DEMO MODE badge, and action controls.
 */
export default function PaymentForm({
  values,
  errors,
  touched,
  isFormValid,
  isProcessing,
  demoResult,
  onChange,
  onBlur,
  onSubmit,
  onReset,
}) {
  const getInputBorderClass = (fieldName) => {
    const hasError = touched[fieldName] && errors[fieldName];
    if (hasError) {
      return 'border-[#DC2626] bg-[#FEF2F2]/40 focus-within:border-[#DC2626] focus-within:ring-2 focus-within:ring-[#DC2626]/15';
    }
    return 'border-[#E2E8F0] bg-[#FFFFFF] hover:border-[#60A5FA] focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-[#2563EB]/15';
  };

  return (
    <section
      aria-labelledby="payment-form-heading"
      className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-sm"
    >
      {/* Card Header */}
      <div className="flex items-start justify-between gap-3 border-b border-[#E2E8F0] px-6 py-5 sm:px-7">
        <div>
          <h1
            id="payment-form-heading"
            className="text-xl font-bold tracking-tight text-[#101828]"
          >
            Payment Details
          </h1>
          <p className="mt-0.5 text-sm text-[#64748B]">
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
            className="mb-1.5 block text-sm font-medium text-[#101828]"
          >
            Full Name <span className="text-[#DC2626]">*</span>
          </label>
          <div
            className={`flex items-center rounded-xl border transition-colors ${getInputBorderClass(
              'fullName'
            )}`}
          >
            <span className="pl-3.5 text-[#64748B]">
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
              className="w-full bg-transparent px-3 py-2.5 text-sm text-[#101828] placeholder:text-[#64748B]/60 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
          {touched.fullName && errors.fullName && (
            <p
              id="fullName-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#DC2626]"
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
            className="mb-1.5 block text-sm font-medium text-[#101828]"
          >
            Email Address <span className="text-[#DC2626]">*</span>
          </label>
          <div
            className={`flex items-center rounded-xl border transition-colors ${getInputBorderClass(
              'email'
            )}`}
          >
            <span className="pl-3.5 text-[#64748B]">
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
              className="w-full bg-transparent px-3 py-2.5 text-sm text-[#101828] placeholder:text-[#64748B]/60 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
          {touched.email && errors.email && (
            <p
              id="email-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#DC2626]"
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
            className="mb-1.5 block text-sm font-medium text-[#101828]"
          >
            Phone Number <span className="text-[#DC2626]">*</span>
          </label>
          <div
            className={`flex items-center overflow-hidden rounded-xl border transition-colors ${getInputBorderClass(
              'phone'
            )}`}
          >
            <span className="flex shrink-0 items-center border-r border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold text-[#101828] select-none">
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
              className="w-full bg-transparent px-3 py-2.5 text-sm tabular-nums text-[#101828] placeholder:text-[#64748B]/60 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
          {touched.phone && errors.phone ? (
            <p
              id="phone-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#DC2626]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.phone}
            </p>
          ) : (
            <p id="phone-hint" className="mt-1.5 text-xs text-[#64748B]">
            </p>
          )}
        </div>

        {/* 4. Payment Amount (INR ₹) */}
        <div>
          <label
            htmlFor="amount"
            className="mb-1.5 block text-sm font-medium text-[#101828]"
          >
            Payment Amount <span className="text-[#DC2626]">*</span>
          </label>
          <div
            className={`flex items-center overflow-hidden rounded-xl border transition-colors ${getInputBorderClass(
              'amount'
            )}`}
          >
            <span className="flex shrink-0 items-center border-r border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[#101828] select-none">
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
              className="w-full bg-transparent px-3 py-2.5 text-sm tabular-nums text-[#101828] placeholder:text-[#64748B]/60 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
            />
            <span className="pr-3.5 text-xs font-semibold tracking-wide text-[#64748B] select-none">
              INR
            </span>
          </div>
          {touched.amount && errors.amount ? (
            <p
              id="amount-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#DC2626]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.amount}
            </p>
          ) : (
            <p id="amount-hint" className="mt-1.5 text-xs text-[#64748B]">
              Minimum ₹1
            </p>
          )}
        </div>

        {/* Small Payment Method Section */}
        <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
          <span className="text-xs font-medium text-[#64748B]">
            Payment Method
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101828]">
            <CreditCard className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            Razorpay
          </span>
        </div>

        {/* Temporary Processing Message */}
        {isProcessing && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-2.5 rounded-xl border border-[#60A5FA]/50 bg-[#F8FAFC] px-3.5 py-3 text-xs"
          >
            <Loader2
              className="h-4 w-4 shrink-0 animate-spin text-[#2563EB]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-[#101828]">
                Processing payment in Demo Mode...
              </p>
              <p className="text-[#64748B]">
                Simulating checkout locally. No real money is transferred.
              </p>
            </div>
          </div>
        )}

        {/* Inline Demo Result Notice */}
        {!isProcessing && demoResult && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-xl border border-[#60A5FA]/50 bg-[#F8FAFC] p-3.5 text-xs"
          >
            <div className="flex items-center justify-between gap-2 font-semibold text-[#101828]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="h-4 w-4 text-[#2563EB]"
                  aria-hidden="true"
                />
                Demo Simulation Complete
              </span>
              <span className="tabular-nums text-[#2563EB]">
                {formatINR(demoResult.amount)}
              </span>
            </div>
            <p className="mt-1 leading-relaxed text-[#64748B]">
              {demoResult.disclaimer}
            </p>
            <p className="mt-1.5 text-[11px] font-medium text-[#101828]">
              Ref: {demoResult.demoReferenceId} • {demoResult.processedAt}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onReset}
            disabled={isProcessing}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#101828] transition-colors hover:bg-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#60A5FA] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCcw className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
            Reset
          </button>

          <button
            type="submit"
            disabled={isProcessing || !isFormValid}
            className="inline-flex flex-[1.6] items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] shadow-xs transition-colors hover:bg-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#60A5FA] focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-[#2563EB]/50"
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
      <div className="flex items-center justify-center gap-1.5 border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-3 text-xs text-[#64748B]">
        <Lock className="h-3.5 w-3.5 text-[#101828]" aria-hidden="true" />
        <span>
          Powered by <span className="font-semibold text-[#101828]">Razorpay</span>
        </span>
      </div>
    </section>
  );
}
