import { useCallback, useEffect, useMemo, useState } from 'react';

import {
  CUSTOMER_PREFILL,
  PAYMENT_AMOUNT_IN_PAISE,
  PAYMENT_METADATA,
  RAZORPAY_SCRIPT_URL,
} from '@/config/payment';
import { requestOrder, verifyPaymentRequest } from '@/services/client/paymentService';
import { formatINR } from '@/utils/currency';
import type { RazorpayOptions, RazorpayResponse } from '@/types/razorpay';

import { useLoadScript } from './useLoadScript';

type CheckoutStatus = 'idle' | 'loading' | 'success' | 'error';

interface CheckoutState {
  status: CheckoutStatus;
  message: string | null;
}

interface PaymentFailedResponse {
  error: {
    description?: string;
  };
}

export const useRazorpayCheckout = () => {
  const [state, setState] = useState<CheckoutState>({ status: 'idle', message: null });
  const { isLoaded, error: scriptError } = useLoadScript(RAZORPAY_SCRIPT_URL);

  useEffect(() => {
    if (scriptError) {
      setState({ status: 'error', message: scriptError });
    }
  }, [scriptError]);

  const setLoading = useCallback((message: string) => {
    setState({ status: 'loading', message });
  }, []);

  const setError = useCallback((message: string) => {
    setState({ status: 'error', message });
  }, []);

  const setSuccess = useCallback((message: string) => {
    setState({ status: 'success', message });
  }, []);

  const initiatePayment = useCallback(async () => {
    if (!isLoaded || !window.Razorpay) {
      setError('Razorpay script is not ready. Please refresh the page.');
      return;
    }

    try {
      setLoading('Creating payment order...');

      const { order, keyId } = await requestOrder(PAYMENT_AMOUNT_IN_PAISE);

      const options: RazorpayOptions = {
        key: keyId,
        amount: order.amount,
        currency: order.currency,
        name: PAYMENT_METADATA.name,
        description: PAYMENT_METADATA.description,
        order_id: order.id,
        image: PAYMENT_METADATA.logoUrl,
        prefill: CUSTOMER_PREFILL,
        modal: {
          ondismiss: () => {
            setState({ status: 'idle', message: 'Payment process cancelled.' });
          },
        },
        handler: async (response: RazorpayResponse) => {
          try {
            setLoading('Verifying payment...');
            const verification = await verifyPaymentRequest({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
            });

            if (!verification.verified || verification.payment?.status !== 'captured') {
              setError(
                'Payment verification failed. Please check your UPI app or try again.',
              );
              return;
            }

            const formattedAmount = formatINR(verification.payment.amount);
            setSuccess(
              `Payment successful! Amount charged: ${formattedAmount}. Payment ID: ${verification.payment.id}.`,
            );
          } catch (verificationError: any) {
            const message = verificationError?.message ?? 'Payment verification failed.';
            setError(message);
          }
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on('payment.failed', (response: PaymentFailedResponse) => {
        const description = response.error.description ?? 'Payment failed. Please try again.';
        setError(description);
      });

      setLoading('Waiting for payment confirmation...');
      razorpay.open();
    } catch (error: any) {
      const message = error?.message ?? 'Unable to initiate payment.';
      setError(message);
    }
  }, [isLoaded, setError, setLoading, setSuccess]);

  const isProcessing = state.status === 'loading';

  const helpers = useMemo(
    () => ({
      initiatePayment,
      isProcessing,
      isReady: isLoaded && !scriptError,
      status: state.status,
      message: state.message,
    }),
    [initiatePayment, isLoaded, isProcessing, scriptError, state.message, state.status],
  );

  return helpers;
};


