'use client';

import PageContainer from '@/components/layout/page-container';
import { useI18n } from '@/components/layout/i18n-provider';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { useOrganization } from '@clerk/nextjs';
import { PricingTable } from '@clerk/nextjs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Info } from 'lucide-react';
import { getBillingInfoContent } from '@/config/infoconfig';

export default function BillingPage() {
  const { organization, isLoaded } = useOrganization();
  const { translate } = useI18n();

  return (
    <PageContainer
      isloading={!isLoaded}
      access={!!organization}
      accessFallback={
        <div className='flex min-h-[400px] items-center justify-center'>
          <div className='space-y-2 text-center'>
            <h2 className='text-2xl font-semibold'>
              {translate('billing.noOrgTitle')}
            </h2>
            <p className='text-muted-foreground'>
              {translate('billing.noOrgDescription')}
            </p>
          </div>
        </div>
      }
      infoContent={getBillingInfoContent(translate)}
      pageTitle={translate('billing.title')}
      pageDescription={translate('billing.description', {
        orgName: organization?.name ?? ''
      })}
    >
      <div className='space-y-6'>
        {/* Info Alert */}
        <Alert>
          <Info className='h-4 w-4' />
          <AlertDescription>{translate('billing.alert')}</AlertDescription>
        </Alert>

        {/* Clerk Pricing Table */}
        <Card>
          <CardHeader>
            <CardTitle>{translate('billing.availablePlans')}</CardTitle>
            <CardDescription>{translate('billing.choosePlan')}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className='mx-auto max-w-4xl'>
              <PricingTable for='organization' />
            </div>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
