import { Metadata } from 'next';
import { t } from '@/lib/i18n';
import { getServerLocale } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  robots: {
    index: false
  }
};

export default async function PrivacyPolicyPage() {
  const locale = await getServerLocale();
  const translate = (key: string) => t(locale, key);

  return (
    <div className='min-h-screen px-4 py-12 sm:px-6 lg:px-8'>
      <div className='mx-auto max-w-3xl space-y-8'>
        {/* Main Heading */}
        <h1 className='text-foreground text-3xl font-bold'>
          {translate('privacy.title')}
        </h1>

        {/* Introduction */}
        <section>
          <h2 className='text-foreground mb-3 text-xl font-semibold'>
            {translate('privacy.introductionTitle')}
          </h2>
          <p className='text-muted-foreground text-base leading-relaxed'>
            {translate('privacy.introductionBody')}
          </p>
        </section>

        {/* Data Collection */}
        <section>
          <h2 className='text-foreground mb-3 text-xl font-semibold'>
            {translate('privacy.collectionTitle')}
          </h2>
          <p className='text-muted-foreground text-base leading-relaxed'>
            {translate('privacy.collectionBody')}
          </p>
        </section>

        {/* Auth handled by Clerk */}
        <section>
          <h2 className='text-foreground mb-3 text-xl font-semibold'>
            {translate('privacy.authTitle')}
          </h2>
          <p className='text-muted-foreground text-base leading-relaxed'>
            {translate('privacy.authBody')}
          </p>
        </section>

        {/* No data misuse */}
        <section>
          <h2 className='text-foreground mb-3 text-xl font-semibold'>
            {translate('privacy.noMisuseTitle')}
          </h2>
          <p className='text-muted-foreground text-base leading-relaxed'>
            {translate('privacy.noMisuseBody')}
          </p>
        </section>

        {/* Demo purpose */}
        <section>
          <h2 className='text-foreground mb-3 text-xl font-semibold'>
            {translate('privacy.demoTitle')}
          </h2>
          <p className='text-muted-foreground text-base leading-relaxed'>
            {translate('privacy.demoBody')}
          </p>
        </section>

        {/* Contact */}
        <section>
          <h2 className='text-foreground mb-3 text-xl font-semibold'>
            {translate('privacy.contactTitle')}
          </h2>
          <p className='text-muted-foreground text-base leading-relaxed'>
            {translate('privacy.contactBody')}{' '}
            <a
              href='mailto:contact@kiranism.dev'
              className='text-primary font-medium hover:underline'
            >
              contact@kiranism.dev
            </a>
            .
          </p>
        </section>

        {/* Last Updated */}
        <div className='border-border border-t pt-4'>
          <p className='text-muted-foreground text-sm'>
            {translate('privacy.lastUpdated')}
          </p>
        </div>
      </div>
    </div>
  );
}
