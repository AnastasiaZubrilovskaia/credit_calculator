export const routePaths = {
  home: '/',
  loan: '/loan',
  product: '/product',
  account: '/account',
  resources: '/resources',
  about: '/about',
  askQuestion: '/ask-question',
  qualityOfService: '/quality-of-service',
  requisites: '/requisites',
  pressCenter: '/press-center',
  career: '/career',
  investors: '/investors',
  analytics: '/analytics',
  businessAndProcesses: '/business-and-processes',
  compliance: '/compliance',
} as const;

export interface NavigationItem {
  label: string;
  to: string;
}

export const headerLinks: NavigationItem[] = [
  { label: 'Credit card', to: routePaths.loan },
  { label: 'Product', to: routePaths.product },
  { label: 'Account', to: routePaths.account },
  { label: 'Resources', to: routePaths.resources },
];

export const footerLinks: NavigationItem[] = [
  { label: 'About bank', to: routePaths.about },
  { label: 'Ask a Question', to: routePaths.askQuestion },
  { label: 'Quality of service', to: routePaths.qualityOfService },
  { label: 'Requisites', to: routePaths.requisites },
  { label: 'Press center', to: routePaths.pressCenter },
  { label: 'Bank career', to: routePaths.career },
  { label: 'Investors', to: routePaths.investors },
  { label: 'Analytics', to: routePaths.analytics },
  { label: 'Business and processes', to: routePaths.businessAndProcesses },
  { label: 'Compliance and business ethics', to: routePaths.compliance },
];
