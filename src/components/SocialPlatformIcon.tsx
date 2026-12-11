import { Globe, Mail, MapPin, Send } from 'lucide-react';
import type { SocialPlatformId } from '../utils/socialHub';

export interface PlatformVisualMeta {
  labelAr: string;
  labelEn: string;
  iconBgClass: string;
  iconColorClass: string;
  placeholderUrl: string;
  placeholderHandle: string;
}

export const SOCIAL_PLATFORM_META: Record<SocialPlatformId, PlatformVisualMeta> = {
  facebook: {
    labelAr: 'فيسبوك',
    labelEn: 'Facebook',
    iconBgClass: 'bg-[#1877F2]/10 dark:bg-[#1877F2]/20',
    iconColorClass: 'text-[#1877F2] dark:text-[#60a5fa]',
    placeholderUrl: 'https://www.facebook.com/compumobdahab',
    placeholderHandle: 'Compu Mob Dahab',
  },
  instagram: {
    labelAr: 'إنستجرام',
    labelEn: 'Instagram',
    iconBgClass: 'bg-[#E1306C]/10 dark:bg-[#E1306C]/20',
    iconColorClass: 'text-[#E1306C] dark:text-[#fb7185]',
    placeholderUrl: 'https://www.instagram.com/compumob.dahab',
    placeholderHandle: '@compumob.dahab',
  },
  tiktok: {
    labelAr: 'تيك توك',
    labelEn: 'TikTok',
    iconBgClass: 'bg-slate-900/10 dark:bg-white/10',
    iconColorClass: 'text-slate-900 dark:text-white',
    placeholderUrl: 'https://www.tiktok.com/@compumob.dahab',
    placeholderHandle: '@compumob.dahab',
  },
  youtube: {
    labelAr: 'يوتيوب',
    labelEn: 'YouTube',
    iconBgClass: 'bg-[#FF0000]/10 dark:bg-[#FF0000]/20',
    iconColorClass: 'text-[#DC2626] dark:text-[#f87171]',
    placeholderUrl: 'https://www.youtube.com/@compumobdahab',
    placeholderHandle: '@compumobdahab',
  },
  x: {
    labelAr: 'إكس (تويتر)',
    labelEn: 'X (Twitter)',
    iconBgClass: 'bg-slate-900/10 dark:bg-white/10',
    iconColorClass: 'text-slate-900 dark:text-white',
    placeholderUrl: 'https://x.com/compumobdahab',
    placeholderHandle: '@compumobdahab',
  },
  linkedin: {
    labelAr: 'لينكدإن',
    labelEn: 'LinkedIn',
    iconBgClass: 'bg-[#0A66C2]/10 dark:bg-[#0A66C2]/20',
    iconColorClass: 'text-[#0A66C2] dark:text-[#60a5fa]',
    placeholderUrl: 'https://www.linkedin.com/company/compumob',
    placeholderHandle: 'Compu Mob',
  },
  telegram: {
    labelAr: 'تيليجرام',
    labelEn: 'Telegram',
    iconBgClass: 'bg-[#229ED9]/10 dark:bg-[#229ED9]/20',
    iconColorClass: 'text-[#0284c7] dark:text-[#38bdf8]',
    placeholderUrl: 'https://t.me/compumobdahab',
    placeholderHandle: '@compumobdahab',
  },
  snapchat: {
    labelAr: 'سناب شات',
    labelEn: 'Snapchat',
    iconBgClass: 'bg-amber-400/20 dark:bg-amber-400/20',
    iconColorClass: 'text-amber-700 dark:text-amber-300',
    placeholderUrl: 'https://www.snapchat.com/add/compumobdahab',
    placeholderHandle: '@compumobdahab',
  },
  threads: {
    labelAr: 'ثريدز',
    labelEn: 'Threads',
    iconBgClass: 'bg-slate-900/10 dark:bg-white/10',
    iconColorClass: 'text-slate-900 dark:text-white',
    placeholderUrl: 'https://www.threads.net/@compumob.dahab',
    placeholderHandle: '@compumob.dahab',
  },
  maps: {
    labelAr: 'خرائط جوجل',
    labelEn: 'Google Maps',
    iconBgClass: 'bg-emerald-600/10 dark:bg-emerald-500/20',
    iconColorClass: 'text-emerald-700 dark:text-emerald-400',
    placeholderUrl: 'https://maps.google.com/?q=Compu+Mob+Dahab',
    placeholderHandle: 'Peace Rd, Dahab',
  },
  website: {
    labelAr: 'رابط موقع إلكتروني',
    labelEn: 'Website Link',
    iconBgClass: 'bg-[#0052cc]/10 dark:bg-blue-500/20',
    iconColorClass: 'text-[#0052cc] dark:text-blue-400',
    placeholderUrl: 'https://compumob.com',
    placeholderHandle: 'compumob.com',
  },
  email: {
    labelAr: 'البريد الإلكتروني',
    labelEn: 'Email',
    iconBgClass: 'bg-slate-700/10 dark:bg-slate-400/20',
    iconColorClass: 'text-slate-700 dark:text-slate-300',
    placeholderUrl: 'mailto:info@compumob.com',
    placeholderHandle: 'info@compumob.com',
  },
};

export function SocialPlatformIcon({
  platform,
  className = 'w-5 h-5',
}: {
  platform: SocialPlatformId;
  className?: string;
}) {
  switch (platform) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.6v3h2.6V21h3.3z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19.5 6.8a4.9 4.9 0 0 1-3.3-1.3 4.8 4.8 0 0 1-1.5-3.3h-2.9v13.2a2.5 2.5 0 1 1-1.7-2.4V10a5.4 5.4 0 1 0 4.6 5.4V8.9a7.7 7.7 0 0 0 4.8 1.6V6.8z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 9 2 12 2 12s0 3 .4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.8.4-4.8.4-4.8s0-3-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.2 3H21l-6.1 7 7.2 11h-5.6l-4.4-6.7L6.2 21H3.4l6.5-7.5L3 3h5.7l4 6.1L18.2 3zm-1 16.2h1.6L7.9 4.7H6.2l11 14.5z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M6.9 8.5v11H3.5v-11h3.4zM5.2 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm15.3 9.7v6.3h-3.4v-5.8c0-1.4-.5-2.4-1.8-2.4-1 0-1.6.7-1.9 1.3-.1.2-.1.6-.1.9v6H9.9v-11h3.3v1.5c.5-.8 1.4-1.8 3.2-1.8 2.3 0 4.1 1.5 4.1 4.9z" />
        </svg>
      );
    case 'telegram':
      return <Send className={className} aria-hidden="true" />;
    case 'snapchat':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 3c-3.1 0-5.4 2.2-5.4 5.4v2c-.5.2-1.2.1-1.6.6-.3.4-.1 1 .5 1.2.6.2 1.2.5 1.2.9 0 .5-.9 1.8-2.4 2.5-.5.2-.7.7-.4 1.1.4.5 1.4.7 2.4.9.3.1.4.5.6.9.2.4.7.5 1.2.4.9-.2 2-.2 2.9.2.6.3 1.4.3 2 0 .9-.4 2-.4 2.9-.2.5.1 1 0 1.2-.4.2-.4.3-.8.6-.9 1-.2 2-.4 2.4-.9.3-.4.1-.9-.4-1.1-1.5-.7-2.4-2-2.4-2.5 0-.4.6-.7 1.2-.9.6-.2.8-.8.5-1.2-.4-.5-1.1-.4-1.6-.6v-2C17.4 5.2 15.1 3 12 3z" />
        </svg>
      );
    case 'threads':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M19 12a7 7 0 1 0-7 7c2.8 0 5.4-1.5 6.4-4.2" />
          <path d="M15.5 12a3.5 3.5 0 1 0-3.5 3.5c2 0 3.5-1.2 3.5-3.5V9.5c0-1.5 1-2.5 2-2.5" />
        </svg>
      );
    case 'maps':
      return <MapPin className={className} aria-hidden="true" />;
    case 'email':
      return <Mail className={className} aria-hidden="true" />;
    default:
      return <Globe className={className} aria-hidden="true" />;
  }
}
