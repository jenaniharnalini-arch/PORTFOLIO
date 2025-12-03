export interface NavItem {
  label: string;
  href: string;
}

export interface Skill {
  name: string;
  category: 'Tech' | 'Product' | 'Business';
  level: number; // 1-100
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}