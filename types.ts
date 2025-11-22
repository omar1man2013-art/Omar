export type Language = 'en' | 'ar';

export interface Translation {
  [key: string]: {
    en: string;
    ar: string;
  };
}

export interface ServiceItem {
  id: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  iconName: 'zap' | 'cpu' | 'settings' | 'code' | 'tool';
}

export interface ProjectItem {
  id: string;
  title: { en: string; ar: string };
  category: { en: string; ar: string };
  description: { en: string; ar: string };
  imageUrl: string;
}

export interface TestimonialItem {
  id: string;
  name: { en: string; ar: string };
  role: { en: string; ar: string };
  content: { en: string; ar: string };
}

export interface NavLink {
  path: string;
  label: { en: string; ar: string };
}