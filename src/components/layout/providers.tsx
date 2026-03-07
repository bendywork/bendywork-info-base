'use client';
import { ClerkProvider } from '@clerk/nextjs';
import { zhCN } from '@clerk/localizations';
import { dark } from '@clerk/themes';
import { Locale } from '@/lib/i18n/messages';
import { useTheme } from 'next-themes';
import React from 'react';
import { I18nProvider } from './i18n-provider';
import { ActiveThemeProvider } from '../themes/active-theme';

export default function Providers({
  activeThemeValue,
  locale,
  children
}: {
  activeThemeValue: string;
  locale: Locale;
  children: React.ReactNode;
}) {
  const { resolvedTheme } = useTheme();
  const clerkLocalization = locale === 'zh' ? zhCN : undefined;

  return (
    <I18nProvider locale={locale}>
      <ActiveThemeProvider initialTheme={activeThemeValue}>
        <ClerkProvider
          appearance={{
            baseTheme: resolvedTheme === 'dark' ? dark : undefined
          }}
          localization={clerkLocalization}
          signInUrl='/auth/sign-in'
          signUpUrl='/auth/sign-up'
          signInFallbackRedirectUrl='/dashboard/overview'
          signUpFallbackRedirectUrl='/dashboard/overview'
          signInForceRedirectUrl='/dashboard/overview'
          signUpForceRedirectUrl='/dashboard/overview'
        >
          {children}
        </ClerkProvider>
      </ActiveThemeProvider>
    </I18nProvider>
  );
}
