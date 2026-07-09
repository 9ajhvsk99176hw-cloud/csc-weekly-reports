import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const COLLEGES: Record<string, string> = {
  medicine: 'كلية الطب والجراحة',
  dentistry: 'كلية طب الأسنان',
  pharmacy: 'كلية الصيدلة الإكلينيكية',
  admin: 'كلية الإدارة الطبية',
  applied: 'كلية العلوم الطبية والتطبيقية',
  lab: 'كلية المختبرات الطبية',
  nursing: 'كلية التمريض العالي',
  engineering: 'كلية الهندسة وعلوم الحاسوب',
  deanship: 'عمادة البيئة والخدمة المجتمعية',
};

export const LEVELS: Record<string, string> = {
  first: 'الأول',
  second: 'الثاني',
  third: 'الثالث',
  fourth: 'الرابع',
  fifth: 'الخامس',
  internship: 'الامتياز',
};

export function getCollegeName(key: string): string {
  return COLLEGES[key] || key;
}

export function getLevelName(key: string): string {
  return LEVELS[key] || key;
}

export function getWeekStart(date: Date = new Date()): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day;
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function getDeadline(): Date {
  const now = new Date();
  const deadline = new Date(now);
  const day = deadline.getDay();
  const diff = day < 4 ? 4 - day : 4 - day + 7;
  deadline.setDate(deadline.getDate() + diff);
  deadline.setHours(20, 0, 0, 0);
  return deadline;
}

export function isLate(submittedAt: Date | string): boolean {
  const deadline = getDeadline();
  return new Date(submittedAt) > deadline;
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleString('ar-SA', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

export function getDeadlineText(): string {
  const deadline = getDeadline();
  const now = new Date();
  const diff = deadline.getTime() - now.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(hours / 24);

  if (diff < 0) return 'انتهى الموعد';
  if (days > 0) return `${days} يوم و ${hours % 24} ساعة`;
  return `${hours} ساعة`;
}
