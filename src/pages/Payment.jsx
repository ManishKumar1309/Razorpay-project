import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PaymentForm from '../components/payment/PaymentForm';
import {
  createDemoTransactionId,
  formatPaymentDateTime,
  initiateDemoPayment,
} from '../services/paymentService';
import { saveTransaction } from '../services/transactionService';
import { validateField, validatePaymentForm } from '../utils/validation';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  amount: '',
};

const INITIAL_TOUCHED = {
  fullName: false,
  email: false,
  phone: false,
  amount: false,
};

/**
 * Single-card Razorpay Payment Form page.
 */
export default function Payment() {
  const navigate = useNavigate();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState(INITIAL_TOUCHED);
  const [isProcessing, setIsProcessing] = useState(false);
  const isSubmittingRef = useRef(false);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const { isValid: isFormValid } = validatePaymentForm(values);

  const handleFieldChange = (fieldName, nextValue) => {
    setValues((prev) => ({
      ...prev,
      [fieldName]: nextValue,
    }));

    if (touched[fieldName]) {
      setErrors((prev) => ({
        ...prev,
        [fieldName]: validateField(fieldName, nextValue),
      }));
    }
  };

  const handleFieldBlur = (fieldName) => {
    setTouched((prev) => ({
      ...prev,
      [fieldName]: true,
    }));

    setErrors((prev) => ({
      ...prev,
      [fieldName]: validateField(fieldName, values[fieldName]),
    }));
  };

  const handleReset = () => {
    if (isSubmittingRef.current || isProcessing) return;
    setValues(INITIAL_VALUES);
    setErrors({});
    setTouched(INITIAL_TOUCHED);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmittingRef.current || isProcessing) return;

    const allTouched = {
      fullName: true,
      email: true,
      phone: true,
      amount: true,
    };
    setTouched(allTouched);

    const { isValid, errors: validationErrors } = validatePaymentForm(values);
    setErrors(validationErrors);

    if (!isValid) {
      return;
    }

    isSubmittingRef.current = true;
    setIsProcessing(true);

    try {
      const result = await initiateDemoPayment(values);
      saveTransaction({
        ...result,
        status: 'Success',
      });
      if (isMountedRef.current) {
        navigate('/payment-success', { state: result });
      }
    } catch {
      const failedRecord = {
        transactionId: createDemoTransactionId(),
        dateTime: formatPaymentDateTime(new Date()),
        customerName: values.fullName.trim(),
        email: values.email.trim(),
        amount: Number(Number(values.amount).toFixed(2)),
        status: 'Failed',
      };
      saveTransaction(failedRecord);
      if (isMountedRef.current) {
        navigate('/payment-failed', {
          state: failedRecord,
        });
      }
    } finally {
      isSubmittingRef.current = false;
      if (isMountedRef.current) {
        setIsProcessing(false);
      }
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4 py-8 text-[#101828] sm:px-6 sm:py-12">
      <div className="w-full max-w-[480px]">
        <PaymentForm
          values={values}
          errors={errors}
          touched={touched}
          isFormValid={isFormValid}
          isProcessing={isProcessing}
          onChange={handleFieldChange}
          onBlur={handleFieldBlur}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />
      </div>
    </main>
  );
}
