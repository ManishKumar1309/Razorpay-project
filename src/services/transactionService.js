const TRANSACTIONS_STORAGE_KEY = 'razorpay_demo_transactions';

/**
 * Normalizes a transaction object for consistent storage and rendering.
 * @param {object} transaction
 * @returns {{
 *   transactionId: string,
 *   customerName: string,
 *   email: string,
 *   amount: number,
 *   status: 'Success' | 'Failed',
 *   dateTime: string
 * }}
 */
function normalizeTransaction(transaction) {
  const status = transaction.status === 'Failed' ? 'Failed' : 'Success';
  const numericAmount = Number(transaction.amount);

  return {
    transactionId: String(transaction.transactionId || ''),
    customerName: String(transaction.customerName || '').trim(),
    email: String(transaction.email || '').trim(),
    amount: Number.isFinite(numericAmount) ? Number(numericAmount.toFixed(2)) : 0,
    status,
    dateTime: String(transaction.dateTime || ''),
  };
}

/**
 * Reads all stored demo transactions from localStorage (newest first).
 * @returns {Array<{
 *   transactionId: string,
 *   customerName: string,
 *   email: string,
 *   amount: number,
 *   status: 'Success' | 'Failed',
 *   dateTime: string
 * }>}
 */
export function getTransactions() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(TRANSACTIONS_STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((item) => item && typeof item === 'object' && item.transactionId)
      .map(normalizeTransaction);
  } catch {
    return [];
  }
}

/**
 * Saves a demo transaction to localStorage, avoiding duplicate transactionIds.
 * @param {object} transaction
 * @returns {Array} Updated list of transactions.
 */
export function saveTransaction(transaction) {
  if (!transaction || !transaction.transactionId) {
    return getTransactions();
  }

  const normalized = normalizeTransaction(transaction);
  const existing = getTransactions();
  const filtered = existing.filter(
    (item) => item.transactionId !== normalized.transactionId
  );
  const updated = [normalized, ...filtered];

  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(
        TRANSACTIONS_STORAGE_KEY,
        JSON.stringify(updated)
      );
    } catch {
      // Ignore storage quota / private mode write errors
    }
  }

  return updated;
}

export { TRANSACTIONS_STORAGE_KEY };
