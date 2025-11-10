import { Alert } from '@/components/common/Alert';

interface PaymentStatusProps {
  message: string | null;
  status: 'idle' | 'loading' | 'success' | 'error';
}

const statusToVariant: Record<Exclude<PaymentStatusProps['status'], 'idle'>, 'info' | 'success' | 'error'> = {
  loading: 'info',
  success: 'success',
  error: 'error',
};

export const PaymentStatus = ({ message, status }: PaymentStatusProps) => {
  if (!message || status === 'idle') {
    return null;
  }

  const variant = statusToVariant[status] ?? 'info';

  return <Alert variant={variant}>{message}</Alert>;
};


