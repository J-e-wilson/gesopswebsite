export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export const corporateLinks: NavLink[] = [
  { label: 'About Us', href: '/about-us' },
  { label: 'Board', href: '/board' },
  { label: 'Management Team', href: '/management-team' },
  { label: 'Service Providers', href: '/service-providers' },
  { label: 'District Representatives', href: '/district-representatives' },
  { label: 'Past Trustees', href: '/past-trustees' },
];

export const mediaLinks: NavLink[] = [
  { label: 'Gallery', href: 'https://www.facebook.com/gesops/videos', external: true },
  { label: 'Videos', href: 'https://www.youtube.com/@gesopstv/videos', external: true },
];

export const resourceLinks: NavLink[] = [
  { label: 'Annual Reports', href: '/annual-reports' },
  { label: 'Member Engagement Reports', href: '/member-engagement-reports' },
  { label: 'Understand Your Benefits', href: '/#calculator' },
  { label: 'Tools', href: '/tools' },
  { label: 'Forms', href: '/forms' },
  { label: 'Fact Sheets', href: '/fact-sheets' },
];

export const MEMBER_PORTAL_URL = 'https://www.gespensions.com.gh/crm/member/login.php';
