import { PAYMENT_AMOUNT_IN_PAISE } from '@/config/payment';
import { formatINR } from '@/utils/currency';

const amountLabel = formatINR(PAYMENT_AMOUNT_IN_PAISE);

export const PaymentSummary = () => (
  <div className="flex flex-col items-center gap-4 text-center">
    <div>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">Amount to Pay</p>
      <p className="text-4xl font-bold text-black dark:text-zinc-50">{amountLabel}</p>
    </div>
    <p className="text-xs text-zinc-500 dark:text-zinc-500">
      Payments are processed securely by Razorpay
    </p>
  </div>
);


