import { NextRequest, NextResponse } from 'next/server';

import {
  capturePaymentAmount,
  fetchPaymentDetails,
  verifyPaymentSignature,
} from '@/services/server/razorpayService';

const toJsonResponse = (message: string, status: number, extra?: Record<string, unknown>) =>
  NextResponse.json({ error: message, verified: false, ...extra }, { status });

export const POST = async (request: NextRequest) => {
  try {
    const body = await request.json();
    const paymentId = String(body?.razorpay_payment_id ?? '');
    const orderId = String(body?.razorpay_order_id ?? '');
    const signature = String(body?.razorpay_signature ?? '');

    if (!paymentId || !orderId || !signature) {
      return toJsonResponse('Missing payment verification details.', 400);
    }

    const isSignatureValid = verifyPaymentSignature(orderId, paymentId, signature);

    if (!isSignatureValid) {
      return toJsonResponse('Invalid payment signature.', 400);
    }

    const payment = await fetchPaymentDetails(paymentId);

    if (!['captured', 'authorized'].includes(payment.status)) {
      return toJsonResponse('Payment status is not valid for capture.', 400, {
        payment_status: payment.status,
        payment_method: payment.method,
      });
    }

    if (payment.method === 'upi' && payment.status !== 'captured') {
      return toJsonResponse('UPI payments must be captured immediately.', 400, {
        payment_status: payment.status,
        payment_method: payment.method,
      });
    }

    if (payment.status === 'authorized') {
      await capturePaymentAmount(payment.id, Number(payment.amount), payment.currency);
    }

    return NextResponse.json({
      success: true,
      verified: true,
      payment: {
        id: payment.id,
        status: 'captured',
        method: payment.method,
        amount: payment.amount,
        order_id: payment.order_id,
      },
      message: 'Payment verified successfully.',
    });
  } catch (error: any) {
    console.error('Error verifying payment:', error);
    return toJsonResponse(error?.message ?? 'Unable to verify payment.', 500);
  }
};


  