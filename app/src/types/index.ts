export type Platform = 'facebook' | 'instagram' | 'twitter' | 'linkedin';

export type PostStatus = 'scheduled' | 'published' | 'draft';

export interface Post {
  id: string;
  content: string;
  platforms: Platform[];
  scheduledDate: string;
  status: PostStatus;
  image?: string;
  createdAt: string;
}

export interface Account {
  id: string;
  platform: Platform;
  name: string;
  connected: boolean;
  avatar?: string;
}

export interface User {
  name: string;
  email: string;
  avatar?: string;
  timezone: string;
  metaAccessToken?: string;
}

export interface Stats {
  scheduled: number;
  published: number;
  accounts: number;
  engagements: number;
}

export const PLATFORM_CONFIG: Record<Platform, { name: string; color: string; bgLight: string }> = {
  facebook: { name: 'فيسبوك', color: '#1877F2', bgLight: '#E7F3FF' },
  instagram: { name: 'إنستغرام', color: '#E4405F', bgLight: '#FDE8EC' },
  twitter: { name: 'تويتر X', color: '#000000', bgLight: '#E7E7E7' },
  linkedin: { name: 'لينكدإن', color: '#0A66C2', bgLight: '#E3F0FA' },
};

export const WEEKDAYS_AR = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

export const MONTHS_AR = [
  'يناير', 'فبراير', 'مارس', 'إبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
];
