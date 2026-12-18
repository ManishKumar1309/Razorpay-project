import { useEffect, useRef, useState } from 'react';
import PaymentForm from '../components/payment/PaymentForm';
import { initiateDemoPayment } from '../services/paymentService';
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
 * Single-card Razorpay Payment Form page (Demo Mode).
 */
export default function Payment() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState(INITIAL_TOUCHED);
  const [isProcessing, setIsProcessing] = useState(false);
  const [demoResult, setDemoResult] = useState(null);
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

    if (demoResult) {
      setDemoResult(null);
    }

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
    setDemoResult(null);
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
    setDemoResult(null);
    setIsProcessing(true);

    try {
      const result = await initiateDemoPayment(values);
      if (isMountedRef.current) {
        setDemoResult(result);
      }
    } catch {
      if (isMountedRef.current) {
        setDemoResult(null);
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
          demoResult={demoResult}
          onChange={handleFieldChange}
          onBlur={handleFieldBlur}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />
      </div>
    </main>
  );
}
