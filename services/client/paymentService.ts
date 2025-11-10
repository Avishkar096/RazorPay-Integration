interface CreateOrderResponse {
  keyId: string;
  order: {
    id: string;
    amount: number;
    currency: string;
  };
}

interface VerifyPaymentResponse {
  verified: boolean;
  payment?: {
    id: string;
    status: string;
    method: string;
    amount: number;
  };
  error?: string;
  payment_status?: string;
  payment_method?: string;
}

const handleResponse = async <T>(response: Response): Promise<T> => {
  const data = (await response.json()) as T;
  if (!response.ok) {
    const error = (data as { error?: string }).error ?? 'Request failed';
    throw new Error(error);
  }
  return data;
};

export const requestOrder = async (amount: number) => {
  const response = await fetch('/api/razorpay/order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount }),
  });

  return handleResponse<CreateOrderResponse>(response);
};

export const verifyPaymentRequest = async (payload: {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}) => {
  const response = await fetch('/api/razorpay/verify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  return handleResponse<VerifyPaymentResponse>(response);
};


