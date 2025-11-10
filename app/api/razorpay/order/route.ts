import { NextRequest, NextResponse } from 'next/server';

import { createRazorpayOrder } from '@/services/server/razorpayService';
import { razorpayEnv } from '@/config/env.server';

export const POST = async (request: NextRequest) => {
  try {
    const body = await request.json();
    const amount = Number(body?.amount ?? 0);

    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { error: 'Amount must be a positive number in paise.' },
        { status: 400 },
      );
    }

    const order = await createRazorpayOrder(amount);

    return NextResponse.json({
      success: true,
      keyId: razorpayEnv.keyId,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
      },
    });
  } catch (error: any) {
    console.error('Error creating Razorpay order:', error);
    return NextResponse.json(
      { error: error?.message ?? 'Unable to create order.' },
      { status: 500 },
    );
  }
};


