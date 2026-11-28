import { Suspense } from 'react';
import { Loader } from 'lucide-react';
import Otp from '@/src/features/auth/components/otp';
import { Metadata } from 'next';
import AuthWrapper from '@/src/features/auth/providers/auth-wrapper';

export const metadata: Metadata = {
  title: 'Verify Email',
  description: 'Verify your email address.',
};
export default function OTPPage() {
  return (
    <AuthWrapper
      title="Check your inbox"
      description="We've sent a verification code to your email. Please check your inbox and enter the code below."
      showLogo={true}
    >
      <Suspense
        fallback={
          <div className="flex items-center justify-center h-96">
            <Loader className="animate-spin" size={24} />
          </div>
        }
      >
        <Otp />
      </Suspense>
    </AuthWrapper>
  );
}
