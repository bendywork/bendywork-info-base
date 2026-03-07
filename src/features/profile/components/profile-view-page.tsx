'use client';

import { UserProfile } from '@clerk/nextjs';
import { ThemeSelector } from '@/components/themes/theme-selector';
import { useI18n } from '@/components/layout/i18n-provider';
import { IconPalette } from '@tabler/icons-react';

export default function ProfileViewPage() {
  const { translate } = useI18n();

  return (
    <div className='flex w-full flex-col p-4'>
      <UserProfile>
        <UserProfile.Page
          label={translate('sidebar.theme')}
          url='theme'
          labelIcon={<IconPalette className='h-4 w-4' />}
        >
          <div className='px-4 py-6'>
            <ThemeSelector />
          </div>
        </UserProfile.Page>
      </UserProfile>
    </div>
  );
}
