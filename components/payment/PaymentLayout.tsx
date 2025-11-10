import { PaymentHero } from '@/components/payment/PaymentHero';
import { PaymentSection } from '@/components/payment/PaymentSection';

export const PaymentLayout = () => (
  <main className="flex min-h-screen w-full items-center justify-center bg-zinc-50 px-6 py-16 font-sans dark:bg-black">
    <div className="flex w-full max-w-2xl flex-col items-center gap-12">
      <PaymentHero />
      <PaymentSection />
    </div>
  </main>
);


