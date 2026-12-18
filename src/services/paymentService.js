const DEMO_PROCESSING_DELAY_MS = 1600;

/**
 * Simulates a Razorpay payment initiation in frontend DEMO MODE.
 * Does NOT call any backend API, load Razorpay Checkout, or transfer real money.
 *
 * @param {{ fullName: string, email: string, phone: string, amount: string }} paymentDetails
 * @returns {Promise<{
 *   status: 'demo_processed',
 *   demoReferenceId: string,
 *   customerName: string,
 *   email: string,
 *   phone: string,
 *   amount: number,
 *   currency: 'INR',
 *   paymentMethod: 'Razorpay',
 *   processedAt: string,
 *   disclaimer: string
 * }>}
 */
export function initiateDemoPayment(paymentDetails) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const randomToken = Math.random().toString(36).slice(2, 8).toUpperCase();
      resolve({
        status: 'demo_processed',
        demoReferenceId: `DEMO-RZP-${randomToken}`,
        customerName: paymentDetails.fullName.trim(),
        email: paymentDetails.email.trim(),
        phone: `+91 ${paymentDetails.phone.trim()}`,
        amount: Number(Number(paymentDetails.amount).toFixed(2)),
        currency: 'INR',
        paymentMethod: 'Razorpay',
        processedAt: new Date().toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
        disclaimer:
          'Demo mode simulation complete. No real payment gateway was invoked and no money was transferred.',
      });
    }, DEMO_PROCESSING_DELAY_MS);
  });
}
