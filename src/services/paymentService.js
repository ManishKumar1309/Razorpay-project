const PAYMENT_PROCESSING_DELAY_MS = 1600;

/**
 * Generates a unique demo transaction identifier for frontend previews.
 * @returns {string}
 */
export function createDemoTransactionId() {
  const timeToken = Date.now().toString(36).slice(-4).toUpperCase();
  const randomToken = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `DEMO-TXN-${timeToken}${randomToken}`;
}

/**
 * Formats a Date into a readable Indian locale date and time string.
 * @param {Date} [date]
 * @returns {string}
 */
export function formatPaymentDateTime(date = new Date()) {
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
}

/**
 * Handles simulated frontend payment initiation while backend integration is pending.
 * Does NOT call any backend API, load Razorpay Checkout, or transfer real money.
 *
 * @param {{ fullName: string, email: string, phone: string, amount: string }} paymentDetails
 * @returns {Promise<{
 *   status: 'processed',
 *   transactionId: string,
 *   dateTime: string,
 *   customerName: string,
 *   email: string,
 *   phone: string,
 *   amount: number,
 *   currency: 'INR',
 *   paymentMethod: 'Razorpay'
 * }>}
 */
export function initiateDemoPayment(paymentDetails) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        status: 'processed',
        transactionId: createDemoTransactionId(),
        dateTime: formatPaymentDateTime(new Date()),
        customerName: paymentDetails.fullName.trim(),
        email: paymentDetails.email.trim(),
        phone: `+91 ${paymentDetails.phone.trim()}`,
        amount: Number(Number(paymentDetails.amount).toFixed(2)),
        currency: 'INR',
        paymentMethod: 'Razorpay',
      });
    }, PAYMENT_PROCESSING_DELAY_MS);
  });
}
