'use client';

import { PaymentButton } from '@/components/payment/PaymentButton';
import { PaymentSummary } from '@/components/payment/PaymentSummary';
import { PaymentStatus } from '@/components/payment/PaymentStatus';
import { useRazorpayCheckout } from '@/hooks/useRazorpayCheckout';

export const PaymentSection = () => {
  const { initiatePayment, isProcessing, isReady, status, message } =
    useRazorpayCheckout();

  return (
    <section className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-8 shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-col items-center gap-6">
        <PaymentSummary />
        <PaymentButton
          onClick={initiatePayment}
          disabled={!isReady || isProcessing}
          isProcessing={isProcessing}
        />
        <PaymentStatus message={message} status={status} />
        <p className="text-center text-xs text-zinc-500">
          Razorpay generates dynamic payment QR codes automatically. Use the payment options in
          the Razorpay popup to complete your transaction.
        </p>
      </div>
    </section>
  );
};


