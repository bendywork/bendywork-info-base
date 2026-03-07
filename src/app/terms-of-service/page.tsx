import type { Metadata } from 'next';
import { t } from '@/lib/i18n';
import { getServerLocale } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'Terms of Service',
  robots: {
    index: false
  }
};

export default async function TermsOfServicePage() {
  const locale = await getServerLocale();
  const translate = (key: string, vars?: Record<string, string>) =>
    t(locale, key, vars);
  const date =
    locale === 'zh'
      ? new Date().toLocaleDateString('zh-CN')
      : new Date().toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric'
        });

  return (
    <div className='min-h-screen px-4 py-12 sm:px-6 lg:px-8'>
      <div className='mx-auto max-w-3xl space-y-8'>
        {/* Main Heading */}
        <div className='text-center'>
          <h1 className='text-foreground text-3xl font-bold'>
            {translate('terms.title')}
          </h1>
          <p className='text-muted-foreground mt-2 text-sm'>
            {translate('terms.lastUpdated', { date })}
          </p>
        </div>

        {/* Introduction */}
        <section>
          <h2 className='text-foreground mb-3 text-xl font-semibold'>
            {translate('terms.introductionTitle')}
          </h2>
          <p className='text-muted-foreground text-base leading-relaxed'>
            {translate('terms.introductionBody')}
          </p>
        </section>

        {/* Demo Purpose */}
        <section>
          <h2 className='text-foreground mb-3 text-xl font-semibold'>
            {translate('terms.demoTitle')}
          </h2>
          <p className='text-muted-foreground text-base leading-relaxed'>
            {translate('terms.demoBody')}
          </p>
        </section>

        {/* Open Source */}
        <section>
          <h2 className='text-foreground mb-3 text-xl font-semibold'>
            {translate('terms.openSourceTitle')}
          </h2>
          <p className='text-muted-foreground text-base leading-relaxed'>
            {translate('terms.openSourceBody')}
          </p>
        </section>

        {/* No Warranty */}
        <section>
          <h2 className='text-foreground mb-3 text-xl font-semibold'>
            {translate('terms.noWarrantyTitle')}
          </h2>
          <p className='text-muted-foreground text-base leading-relaxed'>
            {translate('terms.noWarrantyBody')}
          </p>
        </section>

        {/* Data Usage */}
        <section>
          <h2 className='text-foreground mb-3 text-xl font-semibold'>
            {translate('terms.dataUsageTitle')}
          </h2>
          <p className='text-muted-foreground text-base leading-relaxed'>
            {translate('terms.dataUsageBody')}
          </p>
        </section>

        {/* Changes */}
        <section>
          <h2 className='text-foreground mb-3 text-xl font-semibold'>
            {translate('terms.changesTitle')}
          </h2>
          <p className='text-muted-foreground text-base leading-relaxed'>
            {translate('terms.changesBody')}
          </p>
        </section>

        {/* Contact */}
        <section className='border-border border-t pt-4'>
          <p className='text-muted-foreground text-center text-sm'>
            {translate('terms.contact')}
          </p>
        </section>
      </div>
    </div>
  );
}
