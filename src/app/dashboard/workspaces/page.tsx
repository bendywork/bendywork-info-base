'use client';

import PageContainer from '@/components/layout/page-container';
import { useI18n } from '@/components/layout/i18n-provider';
import { OrganizationList } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import { useTheme } from 'next-themes';
import { getWorkspacesInfoContent } from '@/config/infoconfig';

export default function WorkspacesPage() {
  const { theme } = useTheme();
  const { translate } = useI18n();
  const isDark = theme === 'dark';

  return (
    <PageContainer
      pageTitle={translate('workspaces.title')}
      pageDescription={translate('workspaces.description')}
      infoContent={getWorkspacesInfoContent(translate)}
    >
      <OrganizationList
        appearance={{
          baseTheme: isDark ? dark : undefined,
          elements: {
            organizationListBox: 'space-y-2',
            organizationPreview: 'rounded-lg border p-4 hover:bg-accent',
            organizationPreviewMainIdentifier: 'text-lg font-semibold',
            organizationPreviewSecondaryIdentifier:
              'text-sm text-muted-foreground'
          }
        }}
        afterSelectOrganizationUrl='/dashboard/workspaces/team'
        afterCreateOrganizationUrl='/dashboard/workspaces/team'
      />
    </PageContainer>
  );
}
