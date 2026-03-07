'use client';

import PageContainer from '@/components/layout/page-container';
import { useI18n } from '@/components/layout/i18n-provider';
import { OrganizationProfile } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import { useTheme } from 'next-themes';
import { getTeamInfoContent } from '@/config/infoconfig';

export default function TeamPage() {
  const { theme } = useTheme();
  const { translate } = useI18n();
  const isDark = theme === 'dark';

  return (
    <PageContainer
      pageTitle={translate('team.title')}
      pageDescription={translate('team.description')}
      infoContent={getTeamInfoContent(translate)}
    >
      <OrganizationProfile
        appearance={{
          baseTheme: isDark ? dark : undefined
        }}
      />
    </PageContainer>
  );
}
