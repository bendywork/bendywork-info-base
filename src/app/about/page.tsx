import { Metadata } from 'next';
import { t } from '@/lib/i18n';
import { getServerLocale } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'About'
};

export default async function AboutPage() {
  const locale = await getServerLocale();
  const translate = (key: string) => t(locale, key);

  return (
    <div className='min-h-screen px-4 py-12 sm:px-6 lg:px-8'>
      <div className='mx-auto max-w-3xl'>
        {/* Header */}
        <div className='mb-12 text-center'>
          <h1 className='text-foreground text-3xl font-bold tracking-tight sm:text-4xl'>
            {translate('about.title')}
          </h1>
          <p className='text-muted-foreground mt-4 text-lg'>
            {translate('about.subtitle')}
          </p>
        </div>

        {/* Content Sections */}
        <div className='space-y-8'>
          {/* Open Source Section */}
          <section className='bg-card rounded-2xl border p-8 shadow-sm'>
            <h2 className='text-foreground mb-4 text-xl font-semibold'>
              {translate('about.openSourceTitle')}
            </h2>
            <p className='text-muted-foreground text-lg leading-relaxed'>
              {translate('about.openSourceBody')}
            </p>
          </section>

          {/* Demo Purpose Section */}
          <section className='bg-card rounded-2xl border p-8 shadow-sm'>
            <h2 className='text-foreground mb-4 text-xl font-semibold'>
              {translate('about.demoTitle')}
            </h2>
            <p className='text-muted-foreground text-lg leading-relaxed'>
              {translate('about.demoBody')}
            </p>
          </section>

          {/* Auth Section */}
          <section className='bg-card rounded-2xl border p-8 shadow-sm'>
            <h2 className='text-foreground mb-4 text-xl font-semibold'>
              {translate('about.authTitle')}
            </h2>
            <p className='text-muted-foreground text-lg leading-relaxed'>
              {translate('about.authBody')}
            </p>
          </section>

          {/* Data Privacy Section */}
          <section className='bg-card rounded-2xl border p-8 shadow-sm'>
            <h2 className='text-foreground mb-4 text-xl font-semibold'>
              {translate('about.privacyTitle')}
            </h2>
            <p className='text-muted-foreground text-lg leading-relaxed'>
              {translate('about.privacyBody')}
            </p>
          </section>
        </div>

        {/* Footer Note */}
        <div className='mt-12 text-center'>
          <p className='text-muted-foreground text-sm'>
            {translate('about.footer')}
          </p>
        </div>
      </div>
    </div>
  );
}
