import crypto from 'crypto';
import Razorpay from 'razorpay';

import { razorpayEnv } from '@/config/env.server';

const razorpayClient = new Razorpay({
  key_id: razorpayEnv.keyId,
  key_secret: razorpayEnv.keySecret,
});

export const createRazorpayOrder = async (amount: number) =>
  razorpayClient.orders.create({
    amount,
    currency: 'INR',
    receipt: `receipt_${Date.now()}`,
  });

export const fetchPaymentDetails = (paymentId: string) =>
  razorpayClient.payments.fetch(paymentId);

export const capturePaymentAmount = (
  paymentId: string,
  amount: number,
  currency: string,
) => razorpayClient.payments.capture(paymentId, amount, currency);

export const verifyPaymentSignature = (
  orderId: string,
  paymentId: string,
  signature: string,
) => {
  const generatedSignature = crypto
    .createHmac('sha256', razorpayEnv.keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  const expected = Buffer.from(generatedSignature, 'hex');
  const received = Buffer.from(signature, 'hex');

  if (expected.length !== received.length) {
    return false;
  }

  return crypto.timingSafeEqual(expected, received);
};


