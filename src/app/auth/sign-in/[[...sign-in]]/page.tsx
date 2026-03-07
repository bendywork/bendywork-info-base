import { Metadata } from 'next';
import SignInViewPage from '@/features/auth/components/sign-in-view';
import { getServerLocale } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'Authentication | Sign In',
  description: 'Sign In page for authentication.'
};

export default async function Page() {
  const locale = await getServerLocale();
  return <SignInViewPage locale={locale} />;
}
