'use client';

import { PAYMENT_AMOUNT_IN_PAISE } from '@/config/payment';
import { Spinner } from '@/components/common/Spinner';

interface PaymentButtonProps {
  onClick: () => void;
  disabled: boolean;
  isProcessing: boolean;
}

export const PaymentButton = ({ onClick, disabled, isProcessing }: PaymentButtonProps) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`flex min-w-[200px] items-center justify-center gap-2 rounded-lg px-8 py-4 font-semibold text-white shadow-lg transition-colors ${
      disabled ? 'cursor-not-allowed bg-gray-400' : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
    }`}
  >
    {isProcessing ? <Spinner label="Processing" /> : `Pay ₹${PAYMENT_AMOUNT_IN_PAISE / 100}`}
  </button>
);



