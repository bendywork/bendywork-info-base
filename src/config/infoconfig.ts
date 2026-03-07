import type { InfobarContent } from '@/components/ui/infobar';

type Translator = (key: string) => string;

export function getWorkspacesInfoContent(
  translate: Translator
): InfobarContent {
  return {
    title: translate('infoconfig.workspaces.title'),
    sections: [
      {
        title: translate('infoconfig.workspaces.overview.title'),
        description: translate('infoconfig.workspaces.overview.description'),
        links: [
          {
            title: translate('infoconfig.workspaces.overview.link'),
            url: 'https://clerk.com/docs/organizations/overview'
          }
        ]
      },
      {
        title: translate('infoconfig.workspaces.create.title'),
        description: translate('infoconfig.workspaces.create.description'),
        links: [
          {
            title: translate('infoconfig.workspaces.create.link'),
            url: 'https://clerk.com/blog/how-to-build-multitenant-authentication-with-clerk'
          }
        ]
      },
      {
        title: translate('infoconfig.workspaces.switch.title'),
        description: translate('infoconfig.workspaces.switch.description'),
        links: []
      },
      {
        title: translate('infoconfig.workspaces.features.title'),
        description: translate('infoconfig.workspaces.features.description'),
        links: []
      },
      {
        title: translate('infoconfig.workspaces.serverChecks.title'),
        description: translate(
          'infoconfig.workspaces.serverChecks.description'
        ),
        links: [
          {
            title: translate('infoconfig.workspaces.overview.link'),
            url: 'https://clerk.com/docs/organizations/overview'
          }
        ]
      }
    ]
  };
}

export function getTeamInfoContent(translate: Translator): InfobarContent {
  return {
    title: translate('infoconfig.team.title'),
    sections: [
      {
        title: translate('infoconfig.team.overview.title'),
        description: translate('infoconfig.team.overview.description'),
        links: [
          {
            title: translate('infoconfig.team.overview.link'),
            url: 'https://clerk.com/docs/organizations/overview'
          }
        ]
      },
      {
        title: translate('infoconfig.team.members.title'),
        description: translate('infoconfig.team.members.description'),
        links: []
      },
      {
        title: translate('infoconfig.team.roles.title'),
        description: translate('infoconfig.team.roles.description'),
        links: [
          {
            title: translate('infoconfig.team.roles.link'),
            url: 'https://clerk.com/docs/organizations/overview'
          }
        ]
      },
      {
        title: translate('infoconfig.team.security.title'),
        description: translate('infoconfig.team.security.description'),
        links: []
      },
      {
        title: translate('infoconfig.team.settings.title'),
        description: translate('infoconfig.team.settings.description'),
        links: []
      },
      {
        title: translate('infoconfig.team.rbac.title'),
        description: translate('infoconfig.team.rbac.description'),
        links: []
      }
    ]
  };
}

export function getBillingInfoContent(translate: Translator): InfobarContent {
  return {
    title: translate('infoconfig.billing.title'),
    sections: [
      {
        title: translate('infoconfig.billing.overview.title'),
        description: translate('infoconfig.billing.overview.description'),
        links: [
          {
            title: translate('infoconfig.billing.overview.link'),
            url: 'https://clerk.com/docs/billing/overview'
          }
        ]
      },
      {
        title: translate('infoconfig.billing.plans.title'),
        description: translate('infoconfig.billing.plans.description'),
        links: [
          {
            title: translate('infoconfig.billing.plans.link'),
            url: 'https://dashboard.clerk.com/~/billing/plans'
          }
        ]
      },
      {
        title: translate('infoconfig.billing.features.title'),
        description: translate('infoconfig.billing.features.description'),
        links: []
      },
      {
        title: translate('infoconfig.billing.access.title'),
        description: translate('infoconfig.billing.access.description'),
        links: []
      },
      {
        title: translate('infoconfig.billing.cost.title'),
        description: translate('infoconfig.billing.cost.description'),
        links: []
      },
      {
        title: translate('infoconfig.billing.setup.title'),
        description: translate('infoconfig.billing.setup.description'),
        links: [
          {
            title: translate('infoconfig.billing.setup.link'),
            url: 'https://dashboard.clerk.com/~/billing/settings'
          }
        ]
      },
      {
        title: translate('infoconfig.billing.beta.title'),
        description: translate('infoconfig.billing.beta.description'),
        links: []
      }
    ]
  };
}
