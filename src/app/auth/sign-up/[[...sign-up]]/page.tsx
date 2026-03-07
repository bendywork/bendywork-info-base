import { Metadata } from 'next';
import SignUpViewPage from '@/features/auth/components/sign-up-view';
import { getServerLocale } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'Authentication | Sign Up',
  description: 'Sign Up page for authentication.'
};

export default async function Page() {
  const locale = await getServerLocale();
  return <SignUpViewPage locale={locale} />;
}
